import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Star, Pencil } from 'lucide-react';
import { useSocket } from "../context/SocketContext"
import JoinRoom from '../components/JoinRoom'
import { PlayerContext } from '../context/PlayerContext';

// Import Avatars
import PandaAvatar from '../assets/Profile/PANDA.png';
import RabbitAvatar from '../assets/Profile/RABBIT.png';
import BearAvatar from '../assets/Profile/bear.png';
import CatAvatar from '../assets/Profile/cat.png';
import FoxAvtar from '../assets/Profile/fox.png';
import FrogAvtar from '../assets/Profile/frog.png';
import PandaAvtar from '../assets/Profile/panda.png';
import PenguinAvatar from '../assets/Profile/penguin.png';
import PuppyAvatar from '../assets/Profile/puppy.png';

const AVATARS = [
    { id: 'panda', src: PandaAvatar, name: 'Panda' },
    { id: 'rabbit', src: RabbitAvatar, name: 'Rabbit' },
    { id: 'bear', src: BearAvatar, name: 'Bear' },
    { id: 'fox', src: FoxAvtar, name: 'fox' },
    { id: 'frog', src: FrogAvtar, name: 'frog' },
    { id: 'penguin', src: PenguinAvatar, name: 'penguin' },
    { id: 'puppy', src: PuppyAvatar, name: 'puppy' },
    { id: 'cat', src: CatAvatar, name: 'Cat' },
];


//random names
const nicknames = [
    "DoodleKing",
    "SketchPanda",
    "GigglePenguin",
    "WobblyFox",
    "TinyFrog",
    "FluffyBear",
    "HappyRabbit",
    "BouncyCat",
    "SleepyPuppy",
    "ChubbyPanda",
    "SketchMaster",
    "DoodleWizard",
    "PixelPainter",
    "InkBandit",
    "CrayonHero",
    "BrushNinja",
    "SketchGoblin",
    "ArtSprinter",
    "CanvasKid",
    "LineLegend",
    "NoobArtist",
    "DrawOrCry",
    "GuessMachine",
    "SketchyGuy",
    "WiggleLines",
    "PaintBandit",
    "LazyPainter",
    "OopsArtist",
    "Drawzilla",
    "Guessinator",
    "GiggleGhost",
    "HappyDoodler",
    "TinySketch",
    "BubblyPenguin",
    "SnaccFox",
    "PuddlePanda",
    "SquishyCat",
    "FroggyBoi",
    "MarshmallowBear",
    "CookieRabbit",
    "PotatoDrawer",
    "BananaSketch",
    "OopsIDrewThat",
    "WrongAnswer",
    "ArtButBad",
    "GuessPls",
    "OopsPainter",
    "WhyAmIDrawing",
    "PaintPotato",
    "DoodlePotato"
];

export default function HomePage() {
    const socket = useSocket()
    const { setPlayerAvtar: setGlobalAvatar, setPlayerName: setGlobalName, setRoomId } = useContext(PlayerContext);
    const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0].id);
    const [playerName, setPlayerName] = useState(nicknames[Math.floor(Math.random() * nicknames.length)]);
    const navigate = useNavigate();
    const [showModel, setShowModel] = useState(false);

    useEffect(() => {
        if (!socket) return;
        const handleRoomCreated = (data) => {
            console.log("Room Created:", data.roomId);
            setRoomId(data.roomId);
            navigate('/createGame');
        };

        socket.on("room_created", handleRoomCreated);

        return () => {
            socket.off("room_created", handleRoomCreated);
        };
    }, [socket, navigate]);

    const handleJoinGame = () => {
        if (!playerName.trim()) {
            alert("Please enter your name first!");
            return;
        }

        // Emit the event to the backend that a player joined
        socket.emit('homepage', { name: playerName, avatar: selectedAvatar });
        setGlobalName(playerName);
        setGlobalAvatar(selectedAvatar);

        // In the future, this might open a modal to enter a room code
        // For now, let's just navigate to the game screen
        setShowModel(true)
    };

    const handleCreateGame = () => {
        if (!playerName.trim()) {
            alert("Please enter your name first!");
            return;
        }

        // Emit the event to the backend that a player created a game
        socket.emit('create_room', { name: playerName, avatar: selectedAvatar });
        setGlobalName(playerName);
        setGlobalAvatar(selectedAvatar);

        // We do NOT navigate immediately. The useEffect listener for 'room_created' handles the navigation.
    };

    return (
        <div className="relative h-dvh overflow-hidden w-full bg-[#fefce8] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] flex items-center justify-center p-2 md:p-4 font-patrick">
            {/* The Modal Component (should be toggled via state in the future) */}
            <JoinRoom show={showModel} set={setShowModel} />

            <div className="w-[95vw] sm:w-[85vw] md:w-[75vw] lg:w-[65vw] xl:w-[50vw] max-h-[98dvh] bg-white border-4 border-purple-800 rounded-[30px] md:rounded-[40px] shadow-[8px_10px_0px_#D8B4FE] p-4 md:p-6 lg:p-8 flex flex-col items-center relative -rotate-1">

                {/* Decorative elements */}
                <Star className="absolute top-8 left-8 text-yellow-300 w-8 h-8 opacity-50 -rotate-12" fill="currentColor" />
                <Pencil className="absolute bottom-12 right-8 text-purple-300 w-8 h-8 opacity-50 rotate-45" />

                {/* Sticky Note */}
                <div className="absolute -top-6 -right-4 md:-right-8 bg-[#fef08a] border-2 border-yellow-600 p-3 md:p-4 rounded-br-3xl shadow-[4px_4px_0px_rgba(0,0,0,0.1)] rotate-6 z-20 w-32 md:w-40">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-3 bg-red-400/50 -rotate-2"></div>
                    <p className="text-yellow-900 font-patrick text-sm md:text-base leading-tight text-center font-bold">
                        Invite friends & play! ✨
                    </p>
                </div>

                {/* Title */}
                <div className="flex shrink-0 items-center justify-center gap-2 md:gap-4 mb-1 md:mb-2 mt-4 md:mt-0">
                    <Sparkles className="text-yellow-400 w-6 h-6 md:w-12 md:h-12 animate-pulse" />
                    <h1 className="text-4xl md:text-7xl font-bold text-purple-900 text-center tracking-wider" style={{ textShadow: '3px 3px 0px #FCD34D' }}>
                        doodle-dash
                    </h1>
                    <Sparkles className="text-yellow-400 w-6 h-6 md:w-12 md:h-12 animate-pulse" />
                </div>

                <p className="shrink-0 text-base md:text-2xl text-purple-700 mb-2 md:mb-6 font-bold bg-[#DCFCE7] px-4 md:px-6 py-1 md:py-2 rounded-2xl border-2 border-green-600 -rotate-2 shadow-[2px_3px_0px_#86EFAC] animate-bounce hover:animate-none">
                    Draw. Guess. Laugh.
                </p>

                {/* Avatar Selection Section */}
                <div className="w-full flex-1 min-h-0 flex flex-col items-center mb-4">
                    <h2 className="shrink-0 text-xl md:text-3xl font-bold text-purple-800 mb-2 md:mb-4 text-center flex items-center gap-2">
                        Choose your Avatar
                    </h2>

                    {/* Themed Container for Grid */}
                    <div className="w-full flex-1 min-h-0 bg-purple-50/50 rounded-4xl border-4 border-dashed border-purple-200 p-2 md:p-4 flex flex-col relative overflow-hidden">
                        {/* Grid wrapper with custom scrolling */}
                        <div className="flex-1 w-full grid grid-cols-3 gap-y-6 gap-x-2 md:gap-x-4 justify-items-center items-center overflow-y-auto pr-1 md:pr-2 custom-scrollbar">
                            {AVATARS.map((avatar) => (
                                <div
                                    key={avatar.id}
                                    onClick={() => setSelectedAvatar(avatar.id)}
                                    className={`group relative cursor-pointer transition-all duration-300 ${selectedAvatar === avatar.id ? 'scale-110' : 'hover:scale-105 opacity-80 hover:opacity-100'}`}
                                >
                                    {/* Selection Ring/Glow */}
                                    <div className={`absolute -inset-2 rounded-4xl transition-all duration-300 ${selectedAvatar === avatar.id ? 'bg-yellow-400 opacity-100 blur-[2px]' : 'bg-transparent opacity-0 group-hover:bg-purple-200/50 group-hover:opacity-100'}`}></div>

                                    {/* Avatar Card */}
                                    <div className={`relative w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-3xl md:rounded-4xl border-4 flex items-center justify-center overflow-hidden transition-all duration-300 ${selectedAvatar === avatar.id ? 'bg-white border-purple-800 shadow-[4px_4px_0px_#581C87]' : 'bg-[#f3e8ff]/50 border-purple-200 group-hover:border-purple-300'}`}>
                                        <img
                                            src={avatar.src}
                                            alt={avatar.name}
                                            className={`w-[85%] h-[85%] object-contain transition-transform duration-500 ${selectedAvatar === avatar.id ? 'scale-110 rotate-3' : 'group-hover:scale-110'}`}
                                        />
                                    </div>

                                    {/* Checkmark or Indicator (Optional, subtle) */}
                                    {selectedAvatar === avatar.id && (
                                        <div className="absolute -top-2 -right-2 bg-yellow-400 border-2 border-purple-900 rounded-full p-1 shadow-[2px_2px_0px_#581C87] z-10 animate-bounce">
                                            <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-purple-900" fill="currentColor" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Custom Scrollbar CSS (Inline for now or in index.css) */}
                        <style dangerouslySetInnerHTML={{
                            __html: `
                            .custom-scrollbar::-webkit-scrollbar {
                                width: 8px;
                            }
                            .custom-scrollbar::-webkit-scrollbar-track {
                                background: transparent;
                            }
                            .custom-scrollbar::-webkit-scrollbar-thumb {
                                background: #D8B4FE;
                                border-radius: 20px;
                                border: 2px solid transparent;
                            }
                            .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                                background: #A855F7;
                            }
                        `}} />
                    </div>

                    {/* Cute Dynamic Greeting */}

                </div>

                {/* Name Input */}
                <div className="w-full max-w-md shrink-0 mt-auto md:mt-0 mb-3 md:mb-6 flex flex-col items-center">
                    <h2 className="text-lg md:text-2xl font-bold text-purple-800 mb-1 md:mb-2">What's your name?</h2>
                    <input
                        type="text"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        placeholder="Enter a cool nickname..."
                        className="w-full bg-white border-4 border-purple-800 rounded-xl md:rounded-2xl px-4 py-2 md:px-6 md:py-4 text-lg md:text-2xl font-bold text-purple-900 placeholder:text-purple-300 outline-none focus:ring-4 focus:ring-yellow-300 shadow-[3px_4px_0px_#D8B4FE] md:shadow-[4px_5px_0px_#D8B4FE] transition-all"
                        maxLength={15}
                    />
                </div>

                {/* Action Buttons */}
                <div className="w-full shrink-0 flex flex-col sm:flex-row justify-center items-center gap-2 md:gap-6">
                    <button
                        onClick={handleJoinGame}
                        className="w-full sm:flex-1 max-w-70 bg-green-500 border-4 border-green-700 rounded-2xl md:rounded-3xl py-2 md:py-4 px-4 md:px-6 text-xl md:text-3xl font-bold text-white shadow-[4px_6px_0px_#166534] md:shadow-[6px_8px_0px_#166534] transition-all hover:-translate-y-1 md:hover:-translate-y-2 hover:shadow-[4px_8px_0px_#166534] active:translate-y-1 active:shadow-[0px_0px_0px_#166534]"
                    >
                        Join Game
                    </button>

                    <button
                        onClick={handleCreateGame}
                        className="w-full sm:flex-1 max-w-70 bg-transparent border-4 border-orange-500 rounded-2xl md:rounded-3xl py-2 md:py-4 px-4 md:px-6 text-lg md:text-2xl font-bold text-orange-600 shadow-[3px_4px_0px_#F97316] md:shadow-[4px_6px_0px_#F97316] transition-all hover:-translate-y-1 hover:bg-orange-50 active:translate-y-1 active:shadow-[0px_0px_0px_#F97316]"
                    >
                        Create Game
                    </button>
                </div>

            </div>
        </div>
    );
}
