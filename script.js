function getClosestName(list, score) {
  if (!list || !list.length) return "Unknown";
  let closest = list[0];
  let bestDiff = Math.abs(list[0].score - score);
  for (let i = 1; i < list.length; i++) {
    const diff = Math.abs(list[i].score - score);
    if (diff < bestDiff) {
      bestDiff = diff;
      closest = list[i];
    }
  }
  return closest.name;
}

function fillHardware() {
  const gpuSelect = document.getElementById("gpu");
  const cpuSelect = document.getElementById("cpu");
  const ramSelect = document.getElementById("ram");

  gpuSelect.innerHTML = "";
  cpuSelect.innerHTML = "";
  ramSelect.innerHTML = "";

  gpus.forEach(g => {
    const opt = document.createElement("option");
    opt.value = g.score;
    opt.textContent = g.name;
    gpuSelect.appendChild(opt);
  });

  cpus.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.score;
    opt.textContent = c.name;
    cpuSelect.appendChild(opt);
  });

  rams.forEach(r => {
    const opt = document.createElement("option");
    opt.value = r;
    opt.textContent = r + " GB";
    ramSelect.appendChild(opt);
  });

  // Default to HP Omen target
  gpuSelect.value = "50";
  cpuSelect.value = "52";
  ramSelect.value = "16";
}

function fillGames() {
  const gameSelect = document.getElementById("game");
  const searchInput = document.getElementById("search");
  const searchText = searchInput ? searchInput.value.toLowerCase() : "";
  gameSelect.innerHTML = "";

  Object.keys(games).forEach(key => {
    const game = games[key];
    if (game.name.toLowerCase().includes(searchText)) {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = `${game.name} (${game.year}) - ⭐ ${game.rating}`;
      gameSelect.appendChild(opt);
    }
  });

  showGameInfo();
}

function showGameInfo() {
  const key = document.getElementById("game").value;
  const info = document.getElementById("gameInfo");
  if (!key || !games[key]) {
    info.innerHTML = "";
    return;
  }

  const g = games[key];
  const minGpuName = getClosestName(gpus, g.minGpu);
  const recGpuName = getClosestName(gpus, g.recGpu);
  const ultraGpuName = getClosestName(gpus, g.ultraGpu);
  const minCpuName = getClosestName(cpus, g.minCpu);
  const recCpuName = getClosestName(cpus, g.recCpu);

  info.innerHTML = `
    <strong>${g.name}</strong> (${g.year})<br>
    Genre: ${g.genre} | Rating: ⭐ ${g.rating}<br><br>
    <strong>Minimum:</strong> ${minGpuName}, ${minCpuName}, ${g.minRam}GB RAM<br>
    <strong>Recommended:</strong> ${recGpuName}, ${recCpuName}, ${g.recRam}GB RAM<br>
    <strong>Ultra Target:</strong> ${ultraGpuName}, ${g.recRam}GB RAM
  `;
}

function checkPC() {
  const gpuScore = Number(document.getElementById("gpu").value);
  const cpuScore = Number(document.getElementById("cpu").value);
  const ram = Number(document.getElementById("ram").value);
  const key = document.getElementById("game").value;
  const game = games[key];
  const resultBox = document.getElementById("result");

  if (!game) return;

  resultBox.style.display = "block";

  const gpuMinOk = gpuScore >= game.minGpu;
  const cpuMinOk = cpuScore >= game.minCpu;
  const ramMinOk = ram >= game.minRam;

  const gpuRecOk = gpuScore >= game.recGpu;
  const cpuRecOk = cpuScore >= game.recCpu;
  const ramRecOk = ram >= game.recRam;

  const meetsUltra =
    gpuScore >= game.ultraGpu && cpuScore >= game.recCpu && ram >= game.recRam;
  const meetsRec = gpuRecOk && cpuRecOk && ramRecOk;
  const meetsMin = gpuMinOk && cpuMinOk && ramMinOk;

  const breakdown = `
    <br><small>
      GPU: ${gpuMinOk ? "✅" : "❌"} | CPU: ${cpuMinOk ? "✅" : "❌"} | RAM: ${ramMinOk ? "✅" : "❌"}
    </small>
  `;

  if (meetsUltra) {
    resultBox.style.backgroundColor = "#0d47a1";
    resultBox.style.color = "#ffffff";
    resultBox.innerHTML = "🔵 Ultra Ready: " + game.name + breakdown;
  } else if (meetsRec) {
    resultBox.style.backgroundColor = "#1b5e20";
    resultBox.style.color = "#ffffff";
    resultBox.innerHTML = "🟢 Meets Recommended for " + game.name + breakdown;
  } else if (meetsMin) {
    resultBox.style.backgroundColor = "#f9a825";
    resultBox.style.color = "#000000";
    resultBox.innerHTML = "🟡 Meets Minimum for " + game.name + " (Low/Medium)" + breakdown;
  } else {
    resultBox.style.backgroundColor = "#b71c1c";
    resultBox.style.color = "#ffffff";
    resultBox.innerHTML = "🔴 Below Minimum for " + game.name + breakdown;
  }
}

document.getElementById("game").addEventListener("change", showGameInfo);

window.onload = function () {
  fillHardware();
  fillGames();
};