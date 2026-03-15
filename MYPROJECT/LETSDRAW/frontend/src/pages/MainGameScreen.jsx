import { useEffect, useState, useContext } from 'react'
import { useSocket } from '../context/SocketContext'

import PlayerList from '../components/PlayerList'
import { PlayerContext } from '../context/PlayerContext'

import '../App.css'
import Navbar from '../components/Navbar'
import ChatSection from '../components/ChatSection'
import Tools from '../components/Tools'
import CanvasBoard from '../components/CanvasBoard'
import GameOverModal from '../components/GameOverModal'


function MainGameScreen() {
    const {
        roomId,
        setPlayerList,
        setCurrentDrawer,
        setWordHint,
        setCurrentRound,
        setGameState,
        setGameSettings,
        setTimeRemaining,
        setCurrentWord,
        gameState
    } = useContext(PlayerContext);
    const socket = useSocket();
    const [scoreboard, setScoreboard] = useState(null);

    useEffect(() => {
        if (!socket || !roomId) return;

        socket.emit("get_room_info", { roomId });

        function handleRoomInfo(data) {
            if (data) {
                if (data.players) {
                    setPlayerList(data.players);
                }
                if (data.settings) {
                    setGameSettings(data.settings);
                }

                // If joining an already started game, sync the game state
                if (data.gameState === "PLAYING") {
                    setCurrentDrawer(data.currentDrawer);
                    setWordHint(data.wordHint);
                    setCurrentRound(data.round);
                    setGameState(data.gameState);
                }
            }
        }

        function handleGameStarted(data) {
            setCurrentDrawer(data.drawer);
            setWordHint(data.wordHint);
            setCurrentRound(data.round);
            setGameState("PLAYING");
        }

        function handleNewTurn(data) {
            setCurrentDrawer(data.drawer);
            setWordHint(data.wordHint);
            setCurrentRound(data.round);
            setCurrentWord(null); // Clear previous word immediately

            // Re-map player list to visually move the drawer icon
            setPlayerList(prev => prev.map(p => ({
                ...p,
                isDrawer: p.socketId === data.drawer.socketId
            })));
        }

        socket.on("room_info", handleRoomInfo);
        socket.on("player_joined", handleRoomInfo);
        socket.on("player_left", handleRoomInfo);
        socket.on("game_started", handleGameStarted);

        // Listeners for in-game events
        socket.on("new_turn", handleNewTurn);
        socket.on("word_to_draw", (data) => setCurrentWord(data.word));
        socket.on("time_tick", (data) => setTimeRemaining(data.timeRemaining));
        socket.on("game_over", (data) => {
            setGameState("GAME_OVER");
            setScoreboard(data.scoreboard);
        });

        // Update scores in real-time when someone guesses correctly
        socket.on("correct_guess", (data) => {
            if (data.scores) {
                setPlayerList(data.scores);
            }
        });

        return () => {
            socket.off("room_info", handleRoomInfo);
            socket.off("player_joined", handleRoomInfo);
            socket.off("player_left", handleRoomInfo);
            socket.off("game_started", handleGameStarted);

            socket.off("new_turn", handleNewTurn);
            socket.off("word_to_draw");
            socket.off("time_tick");
            socket.off("game_over");
            socket.off("correct_guess");
        };
    }, [socket, roomId, setPlayerList, setCurrentDrawer, setWordHint, setCurrentRound, setGameState, setTimeRemaining, setCurrentWord]);
    return (
        <div className='p-2 flex flex-col gap-4 lg:gap-6 w-full min-w-[320px] min-h-screen border-purple-800 bg-[#fefce8] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] font-patrick'>

            {gameState === 'GAME_OVER' && <GameOverModal scoreboard={scoreboard} />}

            {/* Navbar area */}
            <div className="w-full shrink-0 min-w-min">
                <Navbar />
            </div>

            {/* Main Content  */}
            <div className="flex flex-col xl:flex-row gap-6 flex-1 w-full min-h-0 pb-2 xl:pb-0 items-stretch">
                {/* Sidebar */}
                <div className="w-full xl:w-80 shrink-0 flex flex-col min-h-75">
                    <PlayerList />
                </div>

                {/* Canvas Area  */}
                <div className="flex-1 min-h-125 xl:min-h-0 bg-white border-2 border-dashed border-gray-300 rounded-3xl flex items-center justify-center overflow-hidden relative">
                    <CanvasBoard />
                </div>

                {/* Right Sidebar */}
                <div className="w-full xl:w-80 shrink-0 flex flex-col min-h-100">
                    <ChatSection />
                </div>
            </div>
            <Tools />
        </div>
    )
}

export default MainGameScreen