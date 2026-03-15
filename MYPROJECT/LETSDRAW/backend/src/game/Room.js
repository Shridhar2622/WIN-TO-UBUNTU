import { WORDS, MAX_PLAYERS, MAX_ROUNDS, ROUND_DURATION, GUESSER_POINTS, DRAWER_POINTS } from "./constants.js";

export default class Room {
    constructor(roomId, hostPlayer) {
        this.roomId = roomId;
        this.players = [];           // Array of { socketId, name, score, isDrawer }
        this.status = "LOBBY";       // "LOBBY" | "PLAYING" | "ROUND_END" | "GAME_OVER"
        this.currentWord = null;
        this.currentDrawerIndex = 0;
        this.round = 0;
        this.maxRounds = MAX_ROUNDS;
        this.drawTime = ROUND_DURATION;
        this.maxPlayers = MAX_PLAYERS;
        this.timer = ROUND_DURATION;
        // Auto-add the host as the first player
        this.addPlayer(hostPlayer);
    }

    // ── Player Management ─────────────────────────────

    addPlayer(player) {
        if (this.isFull()) return false;
        this.players.push({
            socketId: player.socketId,
            name: player.name,
            score: 0,
            isDrawer: false,
            avatar: player.avatar
        });
        return true;
    }

    removePlayer(socketId) {
        const wasDrawer = this.players[this.currentDrawerIndex]?.socketId === socketId;
        this.players = this.players.filter((player) => player.socketId !== socketId);
        // If the drawer left mid-game, move to next turn
        if (wasDrawer && this.status === "PLAYING") {
            // Adjust index since array shrunk
            if (this.currentDrawerIndex >= this.players.length) {
                this.currentDrawerIndex = 0;
                this.round++;
            }
            this.selectWord();
        }
    }

    // ── Game Flow ─────────────────────────────────────

    startGame() {
        this.status = "PLAYING";
        this.round = 1;
        this.currentDrawerIndex = 0;
        this.players[0].isDrawer = true;
        this.selectWord();
    }

    selectWord() {
        const word = WORDS[Math.floor(Math.random() * WORDS.length)];
        this.currentWord = word;
    }

    nextTurn() {
        // Unmark current drawer
        this.players[this.currentDrawerIndex].isDrawer = false;

        this.currentDrawerIndex += 1;

        // Everyone has drawn this round → next round
        if (this.currentDrawerIndex >= this.players.length) {
            this.currentDrawerIndex = 0;
            this.round++;
        }

        // All rounds done → game over
        if (this.round > this.maxRounds) {
            this.status = "GAME_OVER";
            return;
        }

        // Mark new drawer and pick a new word
        this.players[this.currentDrawerIndex].isDrawer = true;
        this.selectWord();
    }

    // ── Gameplay ──────────────────────────────────────

    checkGuess(socketId, guess) {
        // Drawer can't guess their own word
        if (this.players[this.currentDrawerIndex].socketId === socketId) return false;

        if (guess.toLowerCase().trim() === this.currentWord.toLowerCase()) {
            // Award points to the guesser
            const guesser = this.players.find(p => p.socketId === socketId);
            if (guesser) guesser.score += GUESSER_POINTS;

            // Award points to the drawer
            this.players[this.currentDrawerIndex].score += DRAWER_POINTS;
            return true;
        }

        return false;
    }

    // ── Display Helpers ───────────────────────────────

    getWordHint() {
        if (!this.currentWord) return "";
        return this.currentWord
            .split("")
            .map((char, i) => (i === 0 || i === this.currentWord.length - 1) ? char : "_")
            .join(" ");
    }

    getScoreboard() {
        return [...this.players].sort((a, b) => b.score - a.score);
    }

    getCurrentDrawer() {
        return this.players[this.currentDrawerIndex];
    }

    // ── Room Info ─────────────────────────────────────

    isFull() {
        return this.players.length >= this.maxPlayers;
    }

    isEmpty() {
        return this.players.length === 0;
    }
}
