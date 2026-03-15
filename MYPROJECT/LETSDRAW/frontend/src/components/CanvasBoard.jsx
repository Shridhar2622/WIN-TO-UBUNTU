import React, { useRef, useEffect, useState, useContext } from 'react';
import { useSocket } from '../context/SocketContext';
import { PlayerContext } from '../context/PlayerContext';

export default function CanvasBoard() {
    const canvasRef = useRef(null);
    const contextRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);

    const socket = useSocket();
    const {
        roomId,
        currentDrawer,
        activeTool,
        activeColor,
        brushSize
    } = useContext(PlayerContext);

    const isMyTurn = currentDrawer?.socketId === socket?.id;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Make canvas visually fill the container
        const parent = canvas.parentElement;
        canvas.style.width = '100%';
        canvas.style.height = '100%';

        // Only set internal coordinate system ONCE on mount or resize
        const setCanvasDimensions = () => {
            canvas.width = parent.clientWidth;
            canvas.height = parent.clientHeight;
        };

        // Initial set
        setCanvasDimensions();

        const context = canvas.getContext("2d");
        context.lineCap = "round";
        context.lineJoin = "round";
        // White background by default
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);

        contextRef.current = context;

        // Handle resize gracefully
        const resizeListener = () => {
            // Re-evaluating dimensions clears canvas, so a real app would save/restore ImageData.
            // For now, simple resize support.
            const imgData = context.getImageData(0, 0, canvas.width, canvas.height);
            setCanvasDimensions();
            // Restore context settings
            context.lineCap = "round";
            context.lineJoin = "round";
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.putImageData(imgData, 0, 0);
        };

        window.addEventListener('resize', resizeListener);
        return () => window.removeEventListener('resize', resizeListener);
    }, []);

    // Listen to socket draw events
    useEffect(() => {
        if (!socket) return;

        const handleDraw = (data) => {
            const canvas = canvasRef.current;
            const ctx = contextRef.current;
            if (!canvas || !ctx) return;

            // Convert relative coordinates back to absolute based on current dimensions
            const absX0 = data.x0 * canvas.width;
            const absY0 = data.y0 * canvas.height;
            const absX1 = data.x1 * canvas.width;
            const absY1 = data.y1 * canvas.height;

            ctx.lineWidth = data.thickness;
            ctx.strokeStyle = data.color;

            ctx.beginPath();
            ctx.moveTo(absX0, absY0);
            ctx.lineTo(absX1, absY1);
            ctx.stroke();
            ctx.closePath();
        };

        const handleClear = () => {
            const canvas = canvasRef.current;
            const ctx = contextRef.current;
            if (!canvas || !ctx) return;
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        };

        socket.on("draw_update", handleDraw);
        socket.on("canvas_cleared", handleClear);

        return () => {
            socket.off("draw_update", handleDraw);
            socket.off("canvas_cleared", handleClear);
        };
    }, [socket]);

    const drawLine = (x0, y0, x1, y1, color, thickness, emit) => {
        const ctx = contextRef.current;
        if (!ctx) return;

        ctx.lineWidth = thickness;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
        ctx.closePath();

        if (!emit || !socket || !roomId) return;

        const canvas = canvasRef.current;
        // Send relative coordinates (0 to 1) so it works across different screen sizes!
        socket.emit("draw", {
            roomId,
            x0: x0 / canvas.width,
            y0: y0 / canvas.height,
            x1: x1 / canvas.width,
            y1: y1 / canvas.height,
            color,
            thickness
        });
    };

    const getMousePos = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    };

    // Tracking previous pos for continuous line drawing
    const lastPos = useRef({ x: 0, y: 0 });

    const startDrawing = (e) => {
        if (!isMyTurn) return;
        setIsDrawing(true);
        const pos = getMousePos(e);
        lastPos.current = pos;

        // Draw a single dot immediately
        const color = activeTool === 'eraser' ? '#ffffff' : activeColor;
        drawLine(pos.x, pos.y, pos.x, pos.y, color, brushSize, true);
    };

    const finishDrawing = () => {
        setIsDrawing(false);
    };

    const draw = (e) => {
        if (!isDrawing || !isMyTurn) return;

        // Prevent scrolling on touch devices while drawing
        if (e.cancelable) e.preventDefault();

        const pos = getMousePos(e);
        const color = activeTool === 'eraser' ? '#ffffff' : activeColor;

        drawLine(lastPos.current.x, lastPos.current.y, pos.x, pos.y, color, brushSize, true);
        lastPos.current = pos;
    };

    return (
        <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseUp={finishDrawing}
            onMouseOut={finishDrawing}
            onMouseMove={draw}
            onTouchStart={startDrawing}
            onTouchEnd={finishDrawing}
            onTouchCancel={finishDrawing}
            onTouchMove={draw}
            className={`w-full h-full rounded-3xl ${isMyTurn ? (activeTool === 'eraser' ? 'cursor-cell' : 'cursor-crosshair') : 'cursor-default pointer-events-none'}`}
            style={{ touchAction: 'none' }} // Crucial for mobile drawing
        />
    );
}
