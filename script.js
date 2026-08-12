let totalSeconds = 3590; 

function updateTimer() {
  let hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  let seconds = totalSeconds % 60;

  document.getElementById('countdown').innerText = 
    `${hours}h ${minutes < 10 ? '0' : ''}${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`;

  if (totalSeconds > 0) {
    totalSeconds--;
  } else {
    totalSeconds = 3600;
  }
}

setInterval(updateTimer, 1000);