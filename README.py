import psutil
import time

uptime_seconds = time.time() - psutil.boot_time()
uptime_hours = uptime_seconds / 3600
print(f"System uptime: {uptime_hours:.2f} hours")
