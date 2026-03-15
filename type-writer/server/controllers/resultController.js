const Result = require('../models/Result');

// @desc    Get user results
// @route   GET /api/results
// @access  Private
const getResults = async (req, res) => {
    try {
        const results = await Result.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add new result
// @route   POST /api/results
// @access  Private
const addResult = async (req, res) => {
    try {
        const { wpm, accuracy, duration, mode } = req.body;

        if (wpm == null || accuracy == null || duration == null) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const result = await Result.create({
            user: req.user.id,
            wpm,
            accuracy,
            duration,
            mode: mode || 'time',
        });

        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get top 10 leaderboard
// @route   GET /api/results/leaderboard
// @access  Public
const getLeaderboard = async (req, res) => {
    try {
        // Only fetch reasonable times/scores to avoid spam, here just sorting by WPM
        // We group by user to get their top score, then return the highest unique users.
        const topResults = await Result.aggregate([
            { $sort: { wpm: -1 } },
            {
                $group: {
                    _id: "$user",
                    wpm: { $first: "$wpm" },
                    accuracy: { $first: "$accuracy" },
                    duration: { $first: "$duration" },
                    createdAt: { $first: "$createdAt" },
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "userInfo"
                }
            },
            { $unwind: "$userInfo" },
            {
                $project: {
                    _id: 1,
                    wpm: 1,
                    accuracy: 1,
                    duration: 1,
                    createdAt: 1,
                    username: "$userInfo.username"
                }
            },
            { $sort: { wpm: -1 } },
            { $limit: 10 }
        ]);

        res.status(200).json(topResults);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getResults,
    addResult,
    getLeaderboard,
};
