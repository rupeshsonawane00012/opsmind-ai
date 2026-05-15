const si = require("systeminformation");

exports.getSystemMetrics = async (req, res) => {

  try {

    const cpu = await si.currentLoad();

    const memory = await si.mem();

    const disk = await si.fsSize();

    const time = await si.time();

    const os = await si.osInfo();

    res.json({

      cpu: cpu.currentLoad.toFixed(2),

      totalMemory: (
        memory.total / 1024 / 1024 / 1024
      ).toFixed(2),

      usedMemory: (
        memory.used / 1024 / 1024 / 1024
      ).toFixed(2),

      diskUsed: disk[0].use.toFixed(2),

      uptime: (
        time.uptime / 3600
      ).toFixed(2),

      platform: os.platform,

      hostname: os.hostname
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};
