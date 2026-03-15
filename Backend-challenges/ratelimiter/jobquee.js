const express = require("express");
const { nanoid } = require("nanoid");

const app = express();
app.use(express.json());

/* ===============================
   IN-MEMORY STORAGE
================================ */

// Queue to store jobs (FIFO)
const jobQueue = [];

// Map to store job status
const jobStatusMap = new Map();

// Flag to ensure only ONE job runs at a time
let isProcessing = false;


/* ===============================
   CREATE JOB
================================ */
function createJob(from, to, message) {
  return {
    id: nanoid(),
    from,
    to,
    message
  };
}


/* ===============================
   BACKGROUND WORKER
================================ */
function processJob() {
  // if already processing or no jobs, do nothing
  if (isProcessing || jobQueue.length === 0) return;

  const job = jobQueue.shift(); // take first job
  isProcessing = true;

  jobStatusMap.set(job.id, {
    status: "PROCESSING",
    startedAt: new Date(),
    completedAt: null
  });

  console.log("Processing job:", job.id);

  // simulate async work (3 seconds)
  setTimeout(() => {
    // randomly fail some jobs (optional realism)
    const isFailed = Math.random() < 0.2;

    if (isFailed) {
        
      jobStatusMap.set(job.id, {
        status: "FAILED",
        startedAt: jobStatusMap.get(job.id).startedAt,
        completedAt: new Date()
      });
      console.log("Job failed:", job.id);
    } else {
      jobStatusMap.set(job.id, {
        status: "COMPLETED",
        startedAt: jobStatusMap.get(job.id).startedAt,
        completedAt: new Date()
      });
      console.log("Job completed:", job.id);
    }
    isProcessing = false;
  }, 3000);
}

// Run worker continuously
setInterval(processJob, 1000);


/* ===============================
   ROUTES
================================ */

// Create a new job
app.post("/job", (req, res) => {
  const { from, to, message } = req.body;

  if (!from || !to || !message) {
    return res.status(400).json({
      message: "from, to and message are required"
    });
  }

  const job = createJob(from, to, message);

  jobQueue.push(job);
  jobStatusMap.set(job.id, {
    status: "PENDING",
    startedAt: null,
    completedAt: null
  });

  return res.status(201).json({
    message: "Job created successfully",
    jobId: job.id
  });
});


// Get job status
app.get("/job/:id", (req, res) => {
  const { id } = req.params;

  if (!jobStatusMap.has(id)) {
    return res.status(404).json({
      message: "Job not found"
    });
  }

  return res.json(jobStatusMap.get(id));
});


/* ===============================
   SERVER
================================ */
app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
