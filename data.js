// Hardware database (scores 1-100)
const gpus = [{ name: "Intel HD 620 / UHD 620", score: 8 },
  { name: "Vega 7 iGPU (Ryzen 5000U)", score: 14 },
  { name: "Iris Xe Graphics (Laptop)", score: 20 },
  { name: "GT 1030 / MX250", score: 20 },
  { name: "GTX 950 / 960M", score: 22 },
  { name: "GTX 960 4GB", score: 28 },
  { name: "GTX 970", score: 34 },
  { name: "GTX 980", score: 40 },
  { name: "GTX 980 Ti", score: 46 },
  { name: "GTX 1650 Super", score: 56 },
  { name: "GTX 1070 Laptop", score: 60 },
  { name: "GTX 1070 Desktop", score: 66 },
  { name: "GTX 1080 Laptop", score: 70 },
  { name: "GTX 1080 Desktop", score: 76 },
  { name: "GTX 1080 Ti", score: 82 },
  { name: "RTX 2070 Super", score: 80 },
  { name: "RTX 2080 Ti", score: 88 },
  { name: "RTX 3060 Ti", score: 85 },
  { name: "RTX 3070 Ti", score: 92 },
  { name: "RTX 3080", score: 96 },
  { name: "RTX 4070 Laptop", score: 90 },
  { name: "RTX 4070 Ti / Super", score: 97 },
  { name: "AMD RX 570 4GB", score: 36 },
  { name: "AMD RX 5700 XT", score: 68 },
  { name: "Intel Arc A750 / A770", score: 78 },
  { name: "Integrated Vega 8 (Ryzen 4450U)", score: 15 },
  { name: "GTX 1050 2GB / 4GB", score: 25 },
  { name: "GTX 1050 Ti", score: 30 },
  { name: "GTX 1060 3GB", score: 38 },
  { name: "GTX 1060 6GB Max-Q (Laptop)", score: 43 },
  { name: "GTX 1060 6GB (Laptop Standard)", score: 50 },
  { name: "GTX 1060 6GB (Desktop)", score: 55 },
  { name: "GTX 1650", score: 52 },
  { name: "GTX 1660 / 1660 Super", score: 64 },
  { name: "GTX 1660 Ti Laptop", score: 60 },
  { name: "RTX 3050 Laptop", score: 65 },
  { name: "RTX 2060", score: 72 },
  { name: "RTX 3050 Desktop", score: 70 },
  { name: "RTX 3060 Laptop", score: 78 },
  { name: "RTX 3060 Desktop", score: 84 },
  { name: "RTX 3070", score: 90 },
  { name: "RTX 4060 Laptop", score: 88 },
  { name: "RTX 4060 Desktop", score: 93 },
  { name: "RTX 4070 / 4080 / 4090", score: 100 },
  { name: "AMD RX 580 8GB", score: 48 },
  { name: "AMD RX 5600 XT", score: 66 },
  { name: "AMD RX 6600", score: 75 },
  { name: "AMD RX 6700 XT", score: 85 },
  { name: "AMD RX 7600", score: 84 },
  { name: "AMD RX 7800 XT", score: 94 }
];

const cpus = [
  { name: "Ryzen 3 4450U (Low-power)", score: 20 },
  { name: "Intel i5-7300HQ", score: 30 },
  { name: "Intel i7-7700HQ", score: 38 },
  { name: "Intel i5-8300H", score: 42 },
  { name: "Intel i7-8750H (HP Omen Target)", score: 52 },
  { name: "Intel i5-9400F", score: 50 },
  { name: "Intel i5-10400", score: 56 },
  { name: "Ryzen 5 3600", score: 62 },
  { name: "Ryzen 5 5600", score: 70 },
  { name: "Intel i5-12400F", score: 74 },
  { name: "Intel i7-12700K", score: 85 },
  { name: "Ryzen 7 5800X3D", score: 86 },
  { name: "Ryzen 7 7800X3D", score: 98 },
{ name: "Intel Celeron N4020", score: 10 },
  { name: "Intel Pentium Gold G5400", score: 20 },
  { name: "AMD Athlon 3000G", score: 24 },
  { name: "AMD Ryzen 5 3500U", score: 28 },
  { name: "Intel Core i3-8100", score: 34 },
  { name: "Intel Core i3-9100F", score: 36 },
  { name: "AMD Ryzen 3 3200G", score: 38 },
  { name: "AMD Ryzen 5 4500U", score: 40 },
  { name: "Intel Core i5-8400", score: 44 },
  { name: "Intel Core i5-10300H", score: 46 },
  { name: "Intel Core i5-9400F", score: 48 },
  { name: "AMD Ryzen 5 5500U", score: 48 },
  { name: "AMD Ryzen 5 2600", score: 50 },
  { name: "AMD Ryzen 5 2600X", score: 52 },
  { name: "Intel Core i7-10750H", score: 54 },
  { name: "Intel Core i7-8700K", score: 56 },
  { name: "AMD Ryzen 7 4800H", score: 58 },
  { name: "Intel Core i3-12100F", score: 60 },
  { name: "Intel Core i7-11800H", score: 64 },
  { name: "AMD Ryzen 7 3700X", score: 64 },
  { name: "AMD Ryzen 7 5800H", score: 66 },
  { name: "AMD Ryzen 7 5700G", score: 68 },
  { name: "Intel Core i5-12500H", score: 70 },
  { name: "AMD Ryzen 5 5600X", score: 72 },
  { name: "Intel Core i5-13400F", score: 76 },
  { name: "Intel Core i7-13700H", score: 78 },
  { name: "AMD Ryzen 5 7600", score: 80 },
  { name: "AMD Ryzen 9 5900X", score: 84 },
  { name: "Intel Core i9-13900H", score: 84 },
  { name: "AMD Ryzen 7 7700X", score: 88 },
  { name: "Intel Core i7-13700K", score: 90 },
  { name: "AMD Ryzen 9 7900X", score: 92 },
  { name: "Intel Core i7-14700K", score: 95 },
  { name: "AMD Ryzen 9 7950X", score: 97 },
  { name: "Intel Core i9-14900HX", score: 98 },
];

const rams = [2,4, 8, 12, 16, 24, 32, 64];

// Games database
// minGpu / recGpu / ultraGpu = score on our 1-100 GPU scale
// minCpu / recCpu = score on CPU scale
// minRam / recRam = GB
const games = {
  uncharted4: {
    name: "Uncharted 4: A Thief's End",
    year: 2016, rating: "9.0/10", genre: "Action Adventure",
    minGpu: 30, recGpu: 52, ultraGpu: 75,
    minCpu: 35, recCpu: 55,
    minRam: 8, recRam: 16
  },
  wukong: {
    name: "Black Myth: Wukong",
    year: 2024, rating: "8.5/10", genre: "Action RPG",
    minGpu: 45, recGpu: 70, ultraGpu: 90,
    minCpu: 42, recCpu: 65,
    minRam: 16, recRam: 16
  },
  alanwake2: {
    name: "Alan Wake 2",
    year: 2023, rating: "8.9/10", genre: "Survival Horror",
    minGpu: 55, recGpu: 80, ultraGpu: 98,
    minCpu: 48, recCpu: 75,
    minRam: 16, recRam: 16
  },
  bond007: {
    name: "007 First Light",
    year: 2026, rating: "8.2/10", genre: "Action",
    minGpu: 55, recGpu: 78, ultraGpu: 95,
    minCpu: 45, recCpu: 70,
    minRam: 16, recRam: 16
  },
  tlou1: {
    name: "The Last of Us Part I",
    year: 2023, rating: "8.8/10", genre: "Action Adventure",
    minGpu: 50, recGpu: 75, ultraGpu: 92,
    minCpu: 48, recCpu: 70,
    minRam: 16, recRam: 16
  },
  tlou2: {
    name: "The Last of Us Part II Remastered",
    year: 2024, rating: "9.1/10", genre: "Action Adventure",
    minGpu: 48, recGpu: 70, ultraGpu: 88,
    minCpu: 45, recCpu: 65,
    minRam: 16, recRam: 16
  },
  cyberpunk: {
    name: "Cyberpunk 2077",
    year: 2020, rating: "9.0/10", genre: "Action RPG",
    minGpu: 42, recGpu: 70, ultraGpu: 95,
    minCpu: 40, recCpu: 65,
    minRam: 12, recRam: 16
  },
  rdr2: {
    name: "Red Dead Redemption 2",
    year: 2018, rating: "9.7/10", genre: "Action Adventure",
    minGpu: 35, recGpu: 60, ultraGpu: 85,
    minCpu: 38, recCpu: 58,
    minRam: 8, recRam: 16
  },
  re4: {
    name: "Resident Evil 4 Remake",
    year: 2023, rating: "9.3/10", genre: "Horror",
    minGpu: 45, recGpu: 68, ultraGpu: 88,
    minCpu: 42, recCpu: 60,
    minRam: 12, recRam: 16
  },
  eldenring: {
    name: "Elden Ring",
    year: 2022, rating: "9.6/10", genre: "Action RPG",
    minGpu: 42, recGpu: 65, ultraGpu: 85,
    minCpu: 40, recCpu: 60,
    minRam: 12, recRam: 16
  },
  gta5: {
    name: "GTA V",
    year: 2015, rating: "9.0/10", genre: "Open World",
    minGpu: 25, recGpu: 45, ultraGpu: 70,
    minCpu: 25, recCpu: 45,
    minRam: 8, recRam: 16
  },
  witcher3: {
    name: "The Witcher 3: Wild Hunt",
    year: 2015, rating: "9.3/10", genre: "RPG",
    minGpu: 28, recGpu: 48, ultraGpu: 72,
    minCpu: 28, recCpu: 48,
    minRam: 8, recRam: 16
  },
  godofwar: {
    name: "God of War (2018)",
    year: 2018, rating: "9.4/10", genre: "Action",
    minGpu: 38, recGpu: 58, ultraGpu: 82,
    minCpu: 38, recCpu: 55,
    minRam: 8, recRam: 16
  },
  spiderman: {
    name: "Marvel's Spider-Man Remastered",
    year: 2022, rating: "8.7/10", genre: "Action",
    minGpu: 38, recGpu: 60, ultraGpu: 85,
    minCpu: 38, recCpu: 58,
    minRam: 8, recRam: 16
  },
  cod2026: {
    name: "Call of Duty 2026 (MW4 / BO7)",
    year: 2026, rating: "8.0/10", genre: "Shooter",
    minGpu: 45, recGpu: 70, ultraGpu: 90,
    minCpu: 45, recCpu: 68,
    minRam: 16, recRam: 16
  },
  codbo6: {
    name: "Call of Duty: Black Ops 6",
    year: 2024, rating: "8.2/10", genre: "Shooter",
    minGpu: 42, recGpu: 65, ultraGpu: 85,
    minCpu: 42, recCpu: 62,
    minRam: 16, recRam: 16
  },
  nba2k27: {
    name: "NBA 2K27",
    year: 2026, rating: "7.8/10", genre: "Sports",
    minGpu: 40, recGpu: 62, ultraGpu: 82,
    minCpu: 42, recCpu: 60,
    minRam: 12, recRam: 16
  },
  fc27: {
    name: "EA Sports FC 27",
    year: 2026, rating: "8.0/10", genre: "Sports",
    minGpu: 35, recGpu: 58, ultraGpu: 78,
    minCpu: 40, recCpu: 58,
    minRam: 12, recRam: 16
  },
  forzah5: {
    name: "Forza Horizon 5",
    year: 2021, rating: "9.2/10", genre: "Racing",
    minGpu: 42, recGpu: 65, ultraGpu: 88,
    minCpu: 40, recCpu: 60,
    minRam: 12, recRam: 16
  },
  control: {
    name: "Control Ultimate Edition",
    year: 2020, rating: "8.8/10", genre: "Action",
    minGpu: 42, recGpu: 65, ultraGpu: 85,
    minCpu: 38, recCpu: 55,
    minRam: 12, recRam: 16
  },
  hogwarts: {
    name: "Hogwarts Legacy",
    year: 2023, rating: "8.2/10", genre: "Action RPG",
    minGpu: 45, recGpu: 68, ultraGpu: 88,
    minCpu: 40, recCpu: 62,
    minRam: 16, recRam: 16
  },
  ghosts: {
    name: "Ghost of Tsushima",
    year: 2024, rating: "9.1/10", genre: "Action",
    minGpu: 45, recGpu: 68, ultraGpu: 88,
    minCpu: 42, recCpu: 60,
    minRam: 12, recRam: 16
  },
  doom_eternal: {
    name: "DOOM Eternal",
    year: 2020, rating: "9.1/10", genre: "Shooter",
    minGpu: 35, recGpu: 58, ultraGpu: 80,
    minCpu: 35, recCpu: 55,
    minRam: 8, recRam: 16
  },
  valhalla: {
    name: "Assassin's Creed Valhalla",
    year: 2020, rating: "8.1/10", genre: "Action RPG",
    minGpu: 42, recGpu: 65, ultraGpu: 85,
    minCpu: 40, recCpu: 60,
    minRam: 12, recRam: 16
  },
  sekiro: {
    name: "Sekiro: Shadows Die Twice",
    year: 2019, rating: "9.0/10", genre: "Action",
    minGpu: 38, recGpu: 55, ultraGpu: 75,
    minCpu: 35, recCpu: 52,
    minRam: 8, recRam: 16
  },
  helldivers2: {
    name: "Helldivers2",
    year: 2024, rating: "8.5/10", genre: "Shooter",
    minGpu: 45, recGpu: 68, ultraGpu: 88,
    minCpu: 42, recCpu: 62,
    minRam: 16, recRam: 16
  },
  gta4: {
    name: "Grand Theft Auto IV", year: 2008, rating: "9.0/10", genre: "Open World",
    minGpu: 18, recGpu: 35, ultraGpu: 55, minCpu: 20, recCpu: 35, minRam: 4, recRam: 8
  },
  skyrim: {
    name: "The Elder Scrolls V: Skyrim", year: 2011, rating: "9.4/10", genre: "RPG",
    minGpu: 22, recGpu: 38, ultraGpu: 60, minCpu: 22, recCpu: 38, minRam: 8, recRam: 16
  },
  dark_souls_rem: {
    name: "Dark Souls Remastered", year: 2018, rating: "9.0/10", genre: "Action RPG",
    minGpu: 28, recGpu: 45, ultraGpu: 65, minCpu: 28, recCpu: 42, minRam: 6, recRam: 8
  },
  dark_souls2: {
    name: "Dark Souls II: Scholar of the First Sin", year: 2015, rating: "8.5/10", genre: "Action RPG",
    minGpu: 28, recGpu: 45, ultraGpu: 65, minCpu: 28, recCpu: 42, minRam: 6, recRam: 8
  },
  dark_souls3: {
    name: "Dark Souls III", year: 2016, rating: "9.1/10", genre: "Action RPG",
    minGpu: 34, recGpu: 50, ultraGpu: 72, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16
  },
  fallout4: {
    name: "Fallout 4", year: 2015, rating: "8.7/10", genre: "Action RPG",
    minGpu: 32, recGpu: 50, ultraGpu: 75, minCpu: 32, recCpu: 50, minRam: 8, recRam: 16
  },
  fallout_nv: {
    name: "Fallout: New Vegas", year: 2010, rating: "9.0/10", genre: "RPG",
    minGpu: 18, recGpu: 32, ultraGpu: 50, minCpu: 20, recCpu: 32, minRam: 4, recRam: 8
  },
  mass_effect2: {
    name: "Mass Effect 2", year: 2010, rating: "9.5/10", genre: "Action RPG",
    minGpu: 18, recGpu: 32, ultraGpu: 50, minCpu: 20, recCpu: 34, minRam: 4, recRam: 8
  },
  mass_effect3: {
    name: "Mass Effect 3", year: 2012, rating: "9.1/10", genre: "Action RPG",
    minGpu: 22, recGpu: 38, ultraGpu: 58, minCpu: 24, recCpu: 38, minRam: 6, recRam: 8
  },
  mass_effect_le: {
    name: "Mass Effect Legendary Edition", year: 2021, rating: "9.2/10", genre: "Action RPG",
    minGpu: 34, recGpu: 52, ultraGpu: 75, minCpu: 32, recCpu: 50, minRam: 12, recRam: 16
  },
  arkham_city: {
    name: "Batman: Arkham City", year: 2011, rating: "9.4/10", genre: "Action",
    minGpu: 22, recGpu: 38, ultraGpu: 58, minCpu: 24, recCpu: 40, minRam: 4, recRam: 8
  },
  arkham_knight: {
    name: "Batman: Arkham Knight", year: 2015, rating: "8.8/10", genre: "Action",
    minGpu: 34, recGpu: 54, ultraGpu: 78, minCpu: 34, recCpu: 52, minRam: 8, recRam: 16
  },
  bioshock_inf: {
    name: "BioShock Infinite", year: 2013, rating: "9.2/10", genre: "Shooter",
    minGpu: 24, recGpu: 42, ultraGpu: 65, minCpu: 26, recCpu: 42, minRam: 4, recRam: 8
  },
  dishonored: {
    name: "Dishonored", year: 2012, rating: "9.0/10", genre: "Action",
    minGpu: 22, recGpu: 38, ultraGpu: 58, minCpu: 24, recCpu: 38, minRam: 4, recRam: 8
  },
  dishonored2: {
    name: "Dishonored 2", year: 2016, rating: "8.8/10", genre: "Action",
    minGpu: 34, recGpu: 54, ultraGpu: 78, minCpu: 34, recCpu: 52, minRam: 8, recRam: 16
  },
  prey2017: {
    name: "Prey (2017)", year: 2017, rating: "8.8/10", genre: "Shooter",
    minGpu: 34, recGpu: 52, ultraGpu: 76, minCpu: 34, recCpu: 50, minRam: 8, recRam: 16
  },
  tomb_raider_2013: {
    name: "Tomb Raider (2013)", year: 2013, rating: "8.8/10", genre: "Action Adventure",
    minGpu: 26, recGpu: 44, ultraGpu: 66, minCpu: 26, recCpu: 44, minRam: 4, recRam: 8
  },
  rise_tomb: {
    name: "Rise of the Tomb Raider", year: 2016, rating: "9.0/10", genre: "Action Adventure",
    minGpu: 34, recGpu: 52, ultraGpu: 75, minCpu: 32, recCpu: 50, minRam: 8, recRam: 16
  },
  shadow_tomb: {
    name: "Shadow of the Tomb Raider", year: 2018, rating: "8.5/10", genre: "Action Adventure",
    minGpu: 38, recGpu: 56, ultraGpu: 80, minCpu: 36, recCpu: 54, minRam: 8, recRam: 16
  },
  borderlands2: {
    name: "Borderlands 2", year: 2012, rating: "9.1/10", genre: "Shooter",
    minGpu: 22, recGpu: 38, ultraGpu: 58, minCpu: 24, recCpu: 40, minRam: 4, recRam: 8
  },
  borderlands3: {
    name: "Borderlands 3", year: 2019, rating: "8.3/10", genre: "Shooter",
    minGpu: 36, recGpu: 55, ultraGpu: 78, minCpu: 36, recCpu: 54, minRam: 8, recRam: 16
  },
  borderlands4: {
    name: "Borderlands 4", year: 2025, rating: "8.2/10", genre: "Shooter",
    minGpu: 50, recGpu: 72, ultraGpu: 90, minCpu: 46, recCpu: 66, minRam: 16, recRam: 16
  },
  farcry3: {
    name: "Far Cry 3", year: 2012, rating: "9.0/10", genre: "Shooter",
    minGpu: 24, recGpu: 40, ultraGpu: 60, minCpu: 24, recCpu: 40, minRam: 4, recRam: 8
  },
  farcry4: {
    name: "Far Cry 4", year: 2014, rating: "8.5/10", genre: "Shooter",
    minGpu: 28, recGpu: 45, ultraGpu: 68, minCpu: 28, recCpu: 44, minRam: 6, recRam: 8
  },
  farcry5: {
    name: "Far Cry 5", year: 2018, rating: "8.5/10", genre: "Shooter",
    minGpu: 36, recGpu: 54, ultraGpu: 78, minCpu: 34, recCpu: 52, minRam: 8, recRam: 16
  },
  farcry6: {
    name: "Far Cry 6", year: 2021, rating: "7.8/10", genre: "Shooter",
    minGpu: 40, recGpu: 62, ultraGpu: 84, minCpu: 38, recCpu: 58, minRam: 12, recRam: 16
  },
  farcry_primal: {
    name: "Far Cry Primal", year: 2016, rating: "8.0/10", genre: "Action Adventure",
    minGpu: 32, recGpu: 48, ultraGpu: 72, minCpu: 30, recCpu: 46, minRam: 8, recRam: 16
  },
  ac2: {
    name: "Assassin's Creed II", year: 2010, rating: "9.0/10", genre: "Action Adventure",
    minGpu: 16, recGpu: 28, ultraGpu: 45, minCpu: 18, recCpu: 28, minRam: 4, recRam: 8
  },
  ac4_blackflag: {
    name: "Assassin's Creed IV: Black Flag", year: 2013, rating: "8.8/10", genre: "Action Adventure",
    minGpu: 25, recGpu: 42, ultraGpu: 64, minCpu: 25, recCpu: 42, minRam: 6, recRam: 8
  },
  ac_syndicate: {
    name: "Assassin's Creed Syndicate", year: 2015, rating: "8.0/10", genre: "Action Adventure",
    minGpu: 32, recGpu: 50, ultraGpu: 72, minCpu: 32, recCpu: 50, minRam: 8, recRam: 16
  },
  ac_origins: {
    name: "Assassin's Creed Origins", year: 2017, rating: "8.8/10", genre: "Action RPG",
    minGpu: 36, recGpu: 54, ultraGpu: 78, minCpu: 34, recCpu: 52, minRam: 8, recRam: 16
  },
  ac_odyssey: {
    name: "Assassin's Creed Odyssey", year: 2018, rating: "8.8/10", genre: "Action RPG",
    minGpu: 38, recGpu: 56, ultraGpu: 80, minCpu: 36, recCpu: 54, minRam: 8, recRam: 16
  },
  ac_mirage: {
    name: "Assassin's Creed Mirage", year: 2023, rating: "7.8/10", genre: "Action Adventure",
    minGpu: 42, recGpu: 62, ultraGpu: 84, minCpu: 40, recCpu: 58, minRam: 12, recRam: 16
  },
  ac_shadows: {
    name: "Assassin's Creed Shadows", year: 2025, rating: "8.0/10", genre: "Action RPG",
    minGpu: 48, recGpu: 70, ultraGpu: 90, minCpu: 45, recCpu: 65, minRam: 16, recRam: 16
  },
  bf3: {
    name: "Battlefield 3", year: 2011, rating: "9.0/10", genre: "Shooter",
    minGpu: 24, recGpu: 40, ultraGpu: 62, minCpu: 26, recCpu: 42, minRam: 6, recRam: 8
  },
  bf4: {
    name: "Battlefield 4", year: 2013, rating: "8.5/10", genre: "Shooter",
    minGpu: 28, recGpu: 44, ultraGpu: 68, minCpu: 28, recCpu: 46, minRam: 8, recRam: 16
  },
  bf1: {
    name: "Battlefield 1", year: 2016, rating: "8.9/10", genre: "Shooter",
    minGpu: 36, recGpu: 54, ultraGpu: 78, minCpu: 34, recCpu: 52, minRam: 8, recRam: 16
  },
  bfv: {
    name: "Battlefield V", year: 2018, rating: "8.2/10", genre: "Shooter",
    minGpu: 38, recGpu: 58, ultraGpu: 82, minCpu: 36, recCpu: 55, minRam: 8, recRam: 16
  },
  bf2042: {
    name: "Battlefield 2042", year: 2021, rating: "6.5/10", genre: "Shooter",
    minGpu: 42, recGpu: 66, ultraGpu: 86, minCpu: 42, recCpu: 62, minRam: 12, recRam: 16
  },
  cod_bo2: {
    name: "Call of Duty: Black Ops II", year: 2012, rating: "8.8/10", genre: "Shooter",
    minGpu: 22, recGpu: 38, ultraGpu: 58, minCpu: 24, recCpu: 40, minRam: 4, recRam: 8
  },
  cod_bo3: {
    name: "Call of Duty: Black Ops III", year: 2015, rating: "8.0/10", genre: "Shooter",
    minGpu: 30, recGpu: 48, ultraGpu: 70, minCpu: 30, recCpu: 48, minRam: 8, recRam: 16
  },
  cod_iw: {
    name: "Call of Duty: Infinite Warfare", year: 2016, rating: "7.8/10", genre: "Shooter",
    minGpu: 34, recGpu: 52, ultraGpu: 74, minCpu: 32, recCpu: 50, minRam: 8, recRam: 16
  },
  cod_ww2: {
    name: "Call of Duty: WWII", year: 2017, rating: "8.0/10", genre: "Shooter",
    minGpu: 34, recGpu: 52, ultraGpu: 75, minCpu: 34, recCpu: 50, minRam: 8, recRam: 16
  },
  cod_bo4: {
    name: "Call of Duty: Black Ops 4", year: 2018, rating: "8.0/10", genre: "Shooter",
    minGpu: 36, recGpu: 54, ultraGpu: 78, minCpu: 36, recCpu: 52, minRam: 8, recRam: 16
  },
  cod_mw2019: {
    name: "Call of Duty: Modern Warfare (2019)", year: 2019, rating: "8.5/10", genre: "Shooter",
    minGpu: 38, recGpu: 58, ultraGpu: 80, minCpu: 38, recCpu: 56, minRam: 8, recRam: 16
  },
  cod_cw: {
    name: "Call of Duty: Black Ops Cold War", year: 2020, rating: "8.0/10", genre: "Shooter",
    minGpu: 40, recGpu: 62, ultraGpu: 84, minCpu: 40, recCpu: 58, minRam: 12, recRam: 16
  },
  cod_vanguard: {
    name: "Call of Duty: Vanguard", year: 2021, rating: "7.2/10", genre: "Shooter",
    minGpu: 40, recGpu: 62, ultraGpu: 84, minCpu: 40, recCpu: 60, minRam: 12, recRam: 16
  },
  cod_mw2_2022: {
    name: "Call of Duty: Modern Warfare II (2022)", year: 2022, rating: "7.8/10", genre: "Shooter",
    minGpu: 42, recGpu: 65, ultraGpu: 86, minCpu: 42, recCpu: 62, minRam: 12, recRam: 16
  },
  cod_mw3_2023: {
    name: "Call of Duty: Modern Warfare III", year: 2023, rating: "6.5/10", genre: "Shooter",
    minGpu: 42, recGpu: 65, ultraGpu: 86, minCpu: 42, recCpu: 62, minRam: 16, recRam: 16
  },
  cod_warzone: {
    name: "Call of Duty: Warzone", year: 2020, rating: "8.0/10", genre: "Battle Royale",
    minGpu: 40, recGpu: 62, ultraGpu: 84, minCpu: 40, recCpu: 58, minRam: 12, recRam: 16
  },
  re2_remake: {
    name: "Resident Evil 2 Remake", year: 2019, rating: "9.2/10", genre: "Horror",
    minGpu: 36, recGpu: 54, ultraGpu: 78, minCpu: 34, recCpu: 52, minRam: 8, recRam: 16
  },
  re3_remake: {
    name: "Resident Evil 3 Remake", year: 2020, rating: "8.0/10", genre: "Horror",
    minGpu: 38, recGpu: 56, ultraGpu: 80, minCpu: 36, recCpu: 52, minRam: 8, recRam: 16
  },
  re7: {
    name: "Resident Evil 7: Biohazard", year: 2017, rating: "8.8/10", genre: "Horror",
    minGpu: 34, recGpu: 52, ultraGpu: 75, minCpu: 32, recCpu: 50, minRam: 8, recRam: 16
  },
  re6: {
    name: "Resident Evil 6", year: 2013, rating: "7.0/10", genre: "Action Horror",
    minGpu: 24, recGpu: 40, ultraGpu: 60, minCpu: 24, recCpu: 40, minRam: 4, recRam: 8
  },
  re5: {
    name: "Resident Evil 5", year: 2009, rating: "8.0/10", genre: "Action Horror",
    minGpu: 18, recGpu: 30, ultraGpu: 48, minCpu: 18, recCpu: 30, minRam: 4, recRam: 8
  },
  dmc4_se: {
    name: "Devil May Cry 4 Special Edition", year: 2015, rating: "8.5/10", genre: "Action",
    minGpu: 24, recGpu: 40, ultraGpu: 60, minCpu: 24, recCpu: 40, minRam: 4, recRam: 8
  },
  dmc5: {
    name: "Devil May Cry 5", year: 2019, rating: "9.0/10", genre: "Action",
    minGpu: 36, recGpu: 54, ultraGpu: 78, minCpu: 34, recCpu: 52, minRam: 8, recRam: 16
  },
  mgs5_tpp: {
    name: "Metal Gear Solid V: The Phantom Pain", year: 2015, rating: "9.2/10", genre: "Action",
    minGpu: 30, recGpu: 48, ultraGpu: 70, minCpu: 30, recCpu: 48, minRam: 8, recRam: 16
  },
  mgs5_gz: {
    name: "Metal Gear Solid V: Ground Zeroes", year: 2014, rating: "8.0/10", genre: "Action",
    minGpu: 28, recGpu: 44, ultraGpu: 65, minCpu: 28, recCpu: 44, minRam: 4, recRam: 8
  },
  death_stranding_dc: {
    name: "Death Stranding Director's Cut", year: 2022, rating: "8.8/10", genre: "Action",
    minGpu: 40, recGpu: 60, ultraGpu: 82, minCpu: 38, recCpu: 56, minRam: 8, recRam: 16
  },
  hzd_complete: {
    name: "Horizon Zero Dawn Complete Edition", year: 2020, rating: "8.8/10", genre: "Action RPG",
    minGpu: 38, recGpu: 58, ultraGpu: 80, minCpu: 36, recCpu: 54, minRam: 8, recRam: 16
  },
  hfw_complete: {
    name: "Horizon Forbidden West Complete Edition", year: 2024, rating: "8.9/10", genre: "Action RPG",
    minGpu: 46, recGpu: 68, ultraGpu: 88, minCpu: 44, recCpu: 62, minRam: 16, recRam: 16
  },
  days_gone_pc: {
    name: "Days Gone", year: 2021, rating: "8.0/10", genre: "Action Adventure",
    minGpu: 38, recGpu: 58, ultraGpu: 80, minCpu: 36, recCpu: 54, minRam: 8, recRam: 16
  },
  mh_world: {
    name: "Monster Hunter: World", year: 2018, rating: "8.8/10", genre: "Action RPG",
    minGpu: 36, recGpu: 54, ultraGpu: 78, minCpu: 34, recCpu: 50, minRam: 8, recRam: 16
  },
  mh_rise: {
    name: "Monster Hunter Rise", year: 2022, rating: "8.5/10", genre: "Action RPG",
    minGpu: 34, recGpu: 50, ultraGpu: 72, minCpu: 32, recCpu: 48, minRam: 8, recRam: 16
  },
  mh_wilds: {
    name: "Monster Hunter Wilds", year: 2025, rating: "8.5/10", genre: "Action RPG",
    minGpu: 48, recGpu: 70, ultraGpu: 90, minCpu: 44, recCpu: 64, minRam: 16, recRam: 16
  },
  nier_automata: {
    name: "NieR: Automata", year: 2017, rating: "9.0/10", genre: "Action RPG",
    minGpu: 32, recGpu: 48, ultraGpu: 70, minCpu: 30, recCpu: 46, minRam: 8, recRam: 16
  },
  nier_replicant: {
    name: "NieR Replicant ver.1.22", year: 2021, rating: "8.4/10", genre: "Action RPG",
    minGpu: 36, recGpu: 54, ultraGpu: 76, minCpu: 34, recCpu: 50, minRam: 8, recRam: 16
  },
  ff15: {
    name: "Final Fantasy XV Windows Edition", year: 2018, rating: "8.0/10", genre: "JRPG",
    minGpu: 40, recGpu: 60, ultraGpu: 82, minCpu: 36, recCpu: 54, minRam: 8, recRam: 16
  },
  ff7_remake: {
    name: "Final Fantasy VII Remake Intergrade", year: 2021, rating: "8.9/10", genre: "JRPG",
    minGpu: 40, recGpu: 60, ultraGpu: 82, minCpu: 36, recCpu: 54, minRam: 8, recRam: 16
  },
  ff7_rebirth: {
    name: "Final Fantasy VII Rebirth", year: 2025, rating: "9.2/10", genre: "JRPG",
    minGpu: 48, recGpu: 68, ultraGpu: 88, minCpu: 44, recCpu: 62, minRam: 16, recRam: 16
  },
  ff16: {
    name: "Final Fantasy XVI", year: 2024, rating: "8.5/10", genre: "Action RPG",
    minGpu: 48, recGpu: 70, ultraGpu: 90, minCpu: 44, recCpu: 64, minRam: 16, recRam: 16
  },
  p5r: {
    name: "Persona 5 Royal", year: 2022, rating: "9.7/10", genre: "JRPG",
    minGpu: 24, recGpu: 40, ultraGpu: 60, minCpu: 26, recCpu: 40, minRam: 8, recRam: 16
  },
  p4g: {
    name: "Persona 4 Golden", year: 2020, rating: "9.3/10", genre: "JRPG",
    minGpu: 18, recGpu: 30, ultraGpu: 48, minCpu: 20, recCpu: 32, minRam: 4, recRam: 8
  },
  p3r: {
    name: "Persona 3 Reload", year: 2024, rating: "8.9/10", genre: "JRPG",
    minGpu: 34, recGpu: 50, ultraGpu: 72, minCpu: 32, recCpu: 48, minRam: 8, recRam: 16
  },
  yakuza0: {
    name: "Yakuza 0", year: 2018, rating: "9.1/10", genre: "Action Adventure",
    minGpu: 28, recGpu: 44, ultraGpu: 64, minCpu: 28, recCpu: 42, minRam: 4, recRam: 8
  },
  yakuza_lad: {
    name: "Yakuza: Like a Dragon", year: 2020, rating: "8.8/10", genre: "JRPG",
    minGpu: 34, recGpu: 52, ultraGpu: 74, minCpu: 32, recCpu: 50, minRam: 8, recRam: 16
  },
  lad_iw: {
    name: "Like a Dragon: Infinite Wealth", year: 2024, rating: "9.0/10", genre: "JRPG",
    minGpu: 40, recGpu: 60, ultraGpu: 82, minCpu: 38, recCpu: 56, minRam: 12, recRam: 16
  },
  bg3: {
    name: "Baldur's Gate 3", year: 2023, rating: "9.6/10", genre: "RPG",
    minGpu: 40, recGpu: 60, ultraGpu: 82, minCpu: 38, recCpu: 56, minRam: 8, recRam: 16
  },
  dos2: {
    name: "Divinity: Original Sin 2", year: 2017, rating: "9.3/10", genre: "RPG",
    minGpu: 28, recGpu: 44, ultraGpu: 64, minCpu: 28, recCpu: 44, minRam: 4, recRam: 8
  },
  eso: {
    name: "The Elder Scrolls Online", year: 2014, rating: "8.0/10", genre: "MMORPG",
    minGpu: 24, recGpu: 42, ultraGpu: 64, minCpu: 26, recCpu: 44, minRam: 8, recRam: 16
  },
  gw2: {
    name: "Guild Wars 2", year: 2012, rating: "8.8/10", genre: "MMORPG",
    minGpu: 24, recGpu: 40, ultraGpu: 62, minCpu: 28, recCpu: 46, minRam: 8, recRam: 16
  },
  wow: {
    name: "World of Warcraft", year: 2004, rating: "9.0/10", genre: "MMORPG",
    minGpu: 16, recGpu: 32, ultraGpu: 52, minCpu: 20, recCpu: 36, minRam: 8, recRam: 16
  },
  lol: {
    name: "League of Legends", year: 2009, rating: "8.5/10", genre: "MOBA",
    minGpu: 10, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 28, minRam: 4, recRam: 8
  },
  dota2: {
    name: "Dota 2", year: 2013, rating: "8.5/10", genre: "MOBA",
    minGpu: 14, recGpu: 28, ultraGpu: 46, minCpu: 18, recCpu: 32, minRam: 4, recRam: 8
  },
  valorant: {
    name: "Valorant", year: 2020, rating: "8.0/10", genre: "FPS",
    minGpu: 12, recGpu: 24, ultraGpu: 40, minCpu: 18, recCpu: 30, minRam: 4, recRam: 8
  },
  cs2: {
    name: "Counter-Strike 2", year: 2023, rating: "8.5/10", genre: "FPS",
    minGpu: 22, recGpu: 38, ultraGpu: 58, minCpu: 26, recCpu: 42, minRam: 8, recRam: 16
  },
  apex: {
    name: "Apex Legends", year: 2019, rating: "8.4/10", genre: "Battle Royale",
    minGpu: 32, recGpu: 48, ultraGpu: 70, minCpu: 30, recCpu: 48, minRam: 8, recRam: 16
  },
  fortnite: {
    name: "Fortnite", year: 2017, rating: "8.2/10", genre: "Battle Royale",
    minGpu: 24, recGpu: 42, ultraGpu: 66, minCpu: 26, recCpu: 44, minRam: 8, recRam: 16
  },
  pubg: {
    name: "PUBG: Battlegrounds", year: 2017, rating: "7.8/10", genre: "Battle Royale",
    minGpu: 30, recGpu: 46, ultraGpu: 68, minCpu: 30, recCpu: 46, minRam: 8, recRam: 16
  },
  overwatch2: {
    name: "Overwatch 2", year: 2022, rating: "7.5/10", genre: "FPS",
    minGpu: 26, recGpu: 42, ultraGpu: 62, minCpu: 26, recCpu: 42, minRam: 6, recRam: 8
  },
  rocket_league: {
    name: "Rocket League", year: 2015, rating: "8.8/10", genre: "Sports",
    minGpu: 20, recGpu: 34, ultraGpu: 54, minCpu: 22, recCpu: 36, minRam: 4, recRam: 8
  },
  minecraft: {
    name: "Minecraft", year: 2011, rating: "9.0/10", genre: "Sandbox",
    minGpu: 12, recGpu: 24, ultraGpu: 42, minCpu: 16, recCpu: 28, minRam: 4, recRam: 8
  },
  roblox: {
    name: "Roblox", year: 2006, rating: "7.5/10", genre: "Sandbox",
    minGpu: 12, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 26, minRam: 4, recRam: 8
  },
  genshin: {
    name: "Genshin Impact", year: 2020, rating: "8.6/10", genre: "Action RPG",
    minGpu: 24, recGpu: 40, ultraGpu: 62, minCpu: 26, recCpu: 40, minRam: 8, recRam: 16
  },
  hsr: {
    name: "Honkai: Star Rail", year: 2023, rating: "8.6/10", genre: "JRPG",
    minGpu: 26, recGpu: 42, ultraGpu: 64, minCpu: 28, recCpu: 44, minRam: 8, recRam: 16
  },
  wuwa: {
    name: "Wuthering Waves", year: 2024, rating: "8.2/10", genre: "Action RPG",
    minGpu: 34, recGpu: 50, ultraGpu: 72, minCpu: 34, recCpu: 50, minRam: 8, recRam: 16
  },
  zzz: {
    name: "Zenless Zone Zero", year: 2024, rating: "8.3/10", genre: "Action RPG",
    minGpu: 32, recGpu: 48, ultraGpu: 70, minCpu: 32, recCpu: 48, minRam: 8, recRam: 16
  },
  lies_of_p: {
    name: "Lies of P", year: 2023, rating: "8.8/10", genre: "Action RPG",
    minGpu: 42, recGpu: 62, ultraGpu: 82, minCpu: 40, recCpu: 58, minRam: 8, recRam: 16
  },
  ghostrunner: {
    name: "Ghostrunner", year: 2020, rating: "8.4/10", genre: "Action",
    minGpu: 36, recGpu: 54, ultraGpu: 76, minCpu: 34, recCpu: 50, minRam: 8, recRam: 16
  },
  ghostrunner2: {
    name: "Ghostrunner 2", year: 2023, rating: "8.0/10", genre: "Action",
    minGpu: 44, recGpu: 64, ultraGpu: 84, minCpu: 42, recCpu: 60, minRam: 8, recRam: 16
  },
  hifirush: {
    name: "Hi-Fi Rush", year: 2023, rating: "9.0/10", genre: "Action",
    minGpu: 34, recGpu: 52, ultraGpu: 74, minCpu: 32, recCpu: 48, minRam: 8, recRam: 16
  },
  atomic_heart: {
    name: "Atomic Heart", year: 2023, rating: "8.0/10", genre: "FPS",
    minGpu: 42, recGpu: 62, ultraGpu: 82, minCpu: 40, recCpu: 58, minRam: 8, recRam: 16
  },
  dying_light: {
    name: "Dying Light", year: 2015, rating: "8.6/10", genre: "Action Horror",
    minGpu: 32, recGpu: 50, ultraGpu: 72, minCpu: 30, recCpu: 48, minRam: 8, recRam: 16
  },
  dying_light2: {
    name: "Dying Light 2 Stay Human", year: 2022, rating: "8.0/10", genre: "Action Horror",
    minGpu: 42, recGpu: 64, ultraGpu: 84, minCpu: 40, recCpu: 58, minRam: 12, recRam: 16
  },
  dead_island2: {
    name: "Dead Island 2", year: 2023, rating: "8.0/10", genre: "Action Horror",
    minGpu: 42, recGpu: 62, ultraGpu: 82, minCpu: 40, recCpu: 58, minRam: 12, recRam: 16
  },
  l4d2: {
    name: "Left 4 Dead 2", year: 2009, rating: "9.0/10", genre: "FPS",
    minGpu: 14, recGpu: 26, ultraGpu: 44, minCpu: 18, recCpu: 30, minRam: 4, recRam: 8
  },
  b4b: {
    name: "Back 4 Blood", year: 2021, rating: "7.2/10", genre: "FPS",
    minGpu: 36, recGpu: 54, ultraGpu: 76, minCpu: 34, recCpu: 52, minRam: 8, recRam: 16
  },
  the_forest: {
    name: "The Forest", year: 2018, rating: "8.3/10", genre: "Survival",
    minGpu: 32, recGpu: 48, ultraGpu: 70, minCpu: 30, recCpu: 46, minRam: 8, recRam: 16
  },
  sons_forest: {
    name: "Sons of the Forest", year: 2023, rating: "8.5/10", genre: "Survival",
    minGpu: 42, recGpu: 62, ultraGpu: 82, minCpu: 40, recCpu: 58, minRam: 12, recRam: 16
  },
  rust: {
    name: "Rust", year: 2018, rating: "8.0/10", genre: "Survival",
    minGpu: 34, recGpu: 54, ultraGpu: 78, minCpu: 34, recCpu: 54, minRam: 10, recRam: 16
  },
  subnautica: {
    name: "Subnautica", year: 2018, rating: "9.0/10", genre: "Survival",
    minGpu: 30, recGpu: 46, ultraGpu: 68, minCpu: 28, recCpu: 44, minRam: 8, recRam: 16
  },
  valheim: {
    name: "Valheim", year: 2021, rating: "8.8/10", genre: "Survival",
    minGpu: 26, recGpu: 42, ultraGpu: 62, minCpu: 26, recCpu: 42, minRam: 8, recRam: 16
  },
  lethal_company: {
    name: "Lethal Company", year: 2023, rating: "8.6/10", genre: "Co-op Horror",
    minGpu: 18, recGpu: 32, ultraGpu: 50, minCpu: 20, recCpu: 34, minRam: 4, recRam: 8
  },
  phasmophobia: {
    name: "Phasmophobia", year: 2020, rating: "8.5/10", genre: "Co-op Horror",
    minGpu: 20, recGpu: 34, ultraGpu: 54, minCpu: 22, recCpu: 36, minRam: 8, recRam: 8
  },
  hitman_codename47: { name: "Hitman: Codename 47", year: 2001, rating: "7.8/10", genre: "Stealth", minGpu: 10, recGpu: 16, ultraGpu: 28, minCpu: 12, recCpu: 18, minRam: 4, recRam: 8 },
  return_castle_wolf: { name: "Return to Castle Wolfenstein", year: 2001, rating: "8.5/10", genre: "FPS", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  silent_hill_2_orig: { name: "Silent Hill 2 (Original)", year: 2001, rating: "9.4/10", genre: "Horror", minGpu: 14, recGpu: 24, ultraGpu: 40, minCpu: 16, recCpu: 26, minRam: 4, recRam: 8 },
  red_faction1: { name: "Red Faction", year: 2001, rating: "8.2/10", genre: "FPS", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  operation_flashpoint: { name: "Operation Flashpoint: Cold War Crisis", year: 2001, rating: "8.2/10", genre: "Tactical FPS", minGpu: 12, recGpu: 20, ultraGpu: 32, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  serious_sam_first: { name: "Serious Sam: The First Encounter", year: 2001, rating: "8.5/10", genre: "FPS", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  stronghold_2001: { name: "Stronghold", year: 2001, rating: "8.4/10", genre: "Strategy", minGpu: 10, recGpu: 16, ultraGpu: 28, minCpu: 12, recCpu: 18, minRam: 4, recRam: 8 },
  avp2_2001: { name: "Aliens versus Predator 2", year: 2001, rating: "8.2/10", genre: "FPS", minGpu: 14, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 24, minRam: 4, recRam: 8 },
  undying_2001: { name: "Clive Barker's Undying", year: 2001, rating: "8.2/10", genre: "Horror FPS", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  bg2_shadows_amn: { name: "Baldur's Gate II: Shadows of Amn", year: 2001, rating: "9.6/10", genre: "RPG", minGpu: 8, recGpu: 14, ultraGpu: 24, minCpu: 10, recCpu: 16, minRam: 4, recRam: 8 },
  cossacks_2001: { name: "Cossacks: European Wars", year: 2001, rating: "8.2/10", genre: "RTS", minGpu: 10, recGpu: 16, ultraGpu: 28, minCpu: 12, recCpu: 18, minRam: 4, recRam: 8 },
  black_white1: { name: "Black & White", year: 2001, rating: "8.5/10", genre: "God Game", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  ghost_recon_2001: { name: "Tom Clancy's Ghost Recon (2001)", year: 2001, rating: "8.4/10", genre: "Tactical FPS", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  il2_sturmovik: { name: "IL-2 Sturmovik", year: 2001, rating: "8.5/10", genre: "Flight Sim", minGpu: 14, recGpu: 24, ultraGpu: 40, minCpu: 16, recCpu: 26, minRam: 4, recRam: 8 },
  runescape: { name: "RuneScape", year: 2001, rating: "8.0/10", genre: "MMORPG", minGpu: 8, recGpu: 14, ultraGpu: 24, minCpu: 10, recCpu: 16, minRam: 4, recRam: 8 },
  mohaa_2002: { name: "Medal of Honor: Allied Assault", year: 2002, rating: "8.8/10", genre: "FPS", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  splinter_cell_2002: { name: "Tom Clancy's Splinter Cell", year: 2002, rating: "8.8/10", genre: "Stealth", minGpu: 14, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 24, minRam: 4, recRam: 8 },
  hitman2_silent: { name: "Hitman 2: Silent Assassin", year: 2002, rating: "8.4/10", genre: "Stealth", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  mafia1_orig: { name: "Mafia: The City of Lost Heaven", year: 2002, rating: "9.0/10", genre: "Action Adventure", minGpu: 14, recGpu: 24, ultraGpu: 40, minCpu: 16, recCpu: 26, minRam: 4, recRam: 8 },
  sof2: { name: "Soldier of Fortune II: Double Helix", year: 2002, rating: "8.4/10", genre: "FPS", minGpu: 14, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 24, minRam: 4, recRam: 8 },
  nolf2: { name: "No One Lives Forever 2", year: 2002, rating: "8.8/10", genre: "FPS", minGpu: 14, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 24, minRam: 4, recRam: 8 },
  icewind_dale2: { name: "Icewind Dale II", year: 2002, rating: "8.4/10", genre: "RPG", minGpu: 8, recGpu: 14, ultraGpu: 24, minCpu: 10, recCpu: 16, minRam: 4, recRam: 8 },
  jedi_outcast: { name: "Star Wars Jedi Knight II: Jedi Outcast", year: 2002, rating: "8.8/10", genre: "Action", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  ragnarok_online: { name: "Ragnarok Online", year: 2002, rating: "8.0/10", genre: "MMORPG", minGpu: 10, recGpu: 16, ultraGpu: 28, minCpu: 12, recCpu: 18, minRam: 4, recRam: 8 },
  fre_lancer: { name: "Freelancer", year: 2003, rating: "8.8/10", genre: "Space Sim", minGpu: 14, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 24, minRam: 4, recRam: 8 },
  max_payne_2: { name: "Max Payne 2: The Fall of Max Payne", year: 2003, rating: "9.0/10", genre: "Action", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 4, recRam: 8 },
  freedom_fighters: { name: "Freedom Fighters", year: 2003, rating: "8.4/10", genre: "Action", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 4, recRam: 8 },
  beyond_good_evil: { name: "Beyond Good & Evil", year: 2003, rating: "8.8/10", genre: "Action Adventure", minGpu: 14, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 24, minRam: 4, recRam: 8 },
  prince_sands_2003: { name: "Prince of Persia: The Sands of Time", year: 2003, rating: "9.0/10", genre: "Action Adventure", minGpu: 14, recGpu: 24, ultraGpu: 40, minCpu: 16, recCpu: 26, minRam: 4, recRam: 8 },
  tron2_2003: { name: "Tron 2.0", year: 2003, rating: "8.2/10", genre: "FPS", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 4, recRam: 8 },
  blitzkrieg_2003: { name: "Blitzkrieg", year: 2003, rating: "8.2/10", genre: "RTS", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  maplestory: { name: "MapleStory", year: 2003, rating: "7.8/10", genre: "MMORPG", minGpu: 8, recGpu: 14, ultraGpu: 24, minCpu: 10, recCpu: 16, minRam: 4, recRam: 8 },
  max_payne_1_classic: { name: "Max Payne (Classic)", year: 2001, rating: "9.0/10", genre: "Action", minGpu: 10, recGpu: 18, ultraGpu: 32, minCpu: 12, recCpu: 20, minRam: 4, recRam: 8 },
  hitman_contracts: { name: "Hitman: Contracts", year: 2004, rating: "8.2/10", genre: "Stealth", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 4, recRam: 8 },
  painkiller_2004: { name: "Painkiller", year: 2004, rating: "8.2/10", genre: "FPS", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  ut2004_classic: { name: "Unreal Tournament 2004", year: 2004, rating: "9.0/10", genre: "FPS", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 4, recRam: 8 },
  vampire_bloodlines: { name: "Vampire: The Masquerade – Bloodlines", year: 2004, rating: "8.8/10", genre: "RPG", minGpu: 20, recGpu: 32, ultraGpu: 50, minCpu: 22, recCpu: 34, minRam: 6, recRam: 8 },
  riddick_2004: { name: "The Chronicles of Riddick: Escape from Butcher Bay", year: 2004, rating: "8.8/10", genre: "Action", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  bfme1: { name: "The Lord of the Rings: The Battle for Middle-earth", year: 2004, rating: "8.8/10", genre: "RTS", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 6, recRam: 8 },
  evil_genius: { name: "Evil Genius", year: 2004, rating: "8.0/10", genre: "Strategy", minGpu: 16, recGpu: 26, ultraGpu: 40, minCpu: 18, recCpu: 28, minRam: 6, recRam: 8 },
  nfs_underground2: { name: "Need for Speed: Underground 2", year: 2004, rating: "8.5/10", genre: "Racing", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 6, recRam: 8 },
  prince_warrior_ww: { name: "Prince of Persia: Warrior Within", year: 2004, rating: "8.5/10", genre: "Action Adventure", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  everquest2: { name: "EverQuest II", year: 2004, rating: "8.2/10", genre: "MMORPG", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  splinter_cell_ct: { name: "Splinter Cell: Chaos Theory", year: 2005, rating: "9.0/10", genre: "Stealth", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  psychonauts_2005: { name: "Psychonauts", year: 2005, rating: "8.8/10", genre: "Platformer", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 6, recRam: 8 },
  fahrenheit_2005: { name: "Fahrenheit / Indigo Prophecy", year: 2005, rating: "8.2/10", genre: "Adventure", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 6, recRam: 8 },
  guild_wars1: { name: "Guild Wars", year: 2005, rating: "8.8/10", genre: "MMORPG", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 6, recRam: 8 },
  rfactor1: { name: "rFactor", year: 2005, rating: "8.5/10", genre: "Racing Sim", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 6, recRam: 8 },
  silent_hunter3: { name: "Silent Hunter III", year: 2005, rating: "8.4/10", genre: "Sub Sim", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 6, recRam: 8 },
  x3_reunion: { name: "X3: Reunion", year: 2005, rating: "8.0/10", genre: "Space Sim", minGpu: 20, recGpu: 30, ultraGpu: 48, minCpu: 22, recCpu: 32, minRam: 6, recRam: 8 },
  hitman_blood_money: { name: "Hitman: Blood Money", year: 2006, rating: "8.8/10", genre: "Stealth", minGpu: 20, recGpu: 30, ultraGpu: 48, minCpu: 22, recCpu: 32, minRam: 6, recRam: 8 },
  prey_2006: { name: "Prey (2006)", year: 2006, rating: "8.2/10", genre: "FPS", minGpu: 20, recGpu: 30, ultraGpu: 48, minCpu: 22, recCpu: 32, minRam: 6, recRam: 8 },
  dark_messiah: { name: "Dark Messiah of Might and Magic", year: 2006, rating: "8.4/10", genre: "Action RPG", minGpu: 20, recGpu: 32, ultraGpu: 50, minCpu: 22, recCpu: 34, minRam: 6, recRam: 8 },
  bfme2: { name: "Battle for Middle-earth II", year: 2006, rating: "8.8/10", genre: "RTS", minGpu: 20, recGpu: 32, ultraGpu: 50, minCpu: 22, recCpu: 34, minRam: 6, recRam: 8 },
  heroes_mm5: { name: "Heroes of Might and Magic V", year: 2006, rating: "8.4/10", genre: "Strategy", minGpu: 20, recGpu: 30, ultraGpu: 48, minCpu: 22, recCpu: 32, minRam: 6, recRam: 8 },
  flatout2: { name: "FlatOut 2", year: 2006, rating: "8.6/10", genre: "Racing", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  trackmania_nations: { name: "TrackMania Nations", year: 2006, rating: "8.4/10", genre: "Racing", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 6, recRam: 8 },
  test_drive_unlimited: { name: "Test Drive Unlimited", year: 2006, rating: "8.2/10", genre: "Racing", minGpu: 20, recGpu: 30, ultraGpu: 48, minCpu: 22, recCpu: 32, minRam: 6, recRam: 8 },
  nfs_carbon: { name: "Need for Speed: Carbon", year: 2006, rating: "8.0/10", genre: "Racing", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  just_cause1: { name: "Just Cause", year: 2006, rating: "7.8/10", genre: "Action", minGpu: 20, recGpu: 30, ultraGpu: 48, minCpu: 22, recCpu: 32, minRam: 6, recRam: 8 },
  hl2_ep1: { name: "Half-Life 2: Episode One", year: 2006, rating: "8.8/10", genre: "FPS", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  the_witcher1: { name: "The Witcher (2007)", year: 2007, rating: "8.6/10", genre: "RPG", minGpu: 22, recGpu: 34, ultraGpu: 52, minCpu: 24, recCpu: 36, minRam: 6, recRam: 8 },
  lost_planet_extreme: { name: "Lost Planet: Extreme Condition", year: 2007, rating: "8.0/10", genre: "Action", minGpu: 24, recGpu: 36, ultraGpu: 56, minCpu: 26, recCpu: 38, minRam: 6, recRam: 8 },
  penumbra_overture: { name: "Penumbra: Overture", year: 2007, rating: "8.0/10", genre: "Horror", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  hl2_ep2: { name: "Half-Life 2: Episode Two", year: 2007, rating: "9.0/10", genre: "FPS", minGpu: 20, recGpu: 30, ultraGpu: 48, minCpu: 22, recCpu: 32, minRam: 6, recRam: 8 },
  mirrors_edge_2008: { name: "Mirror's Edge", year: 2008, rating: "8.4/10", genre: "Action", minGpu: 22, recGpu: 34, ultraGpu: 52, minCpu: 24, recCpu: 36, minRam: 6, recRam: 8 },
  prince_persia_2008: { name: "Prince of Persia (2008)", year: 2008, rating: "8.0/10", genre: "Action Adventure", minGpu: 22, recGpu: 34, ultraGpu: 52, minCpu: 24, recCpu: 36, minRam: 6, recRam: 8 },
  penumbra_black_plague: { name: "Penumbra: Black Plague", year: 2008, rating: "8.2/10", genre: "Horror", minGpu: 20, recGpu: 30, ultraGpu: 48, minCpu: 22, recCpu: 32, minRam: 6, recRam: 8 },
  red_faction_guerrilla: { name: "Red Faction: Guerrilla", year: 2009, rating: "8.2/10", genre: "Action", minGpu: 24, recGpu: 36, ultraGpu: 56, minCpu: 26, recCpu: 38, minRam: 6, recRam: 8 },
  prototype1_2009: { name: "Prototype", year: 2009, rating: "8.0/10", genre: "Action", minGpu: 24, recGpu: 36, ultraGpu: 56, minCpu: 26, recCpu: 38, minRam: 6, recRam: 8 },
  saints_row2: { name: "Saints Row 2", year: 2009, rating: "8.2/10", genre: "Action", minGpu: 24, recGpu: 36, ultraGpu: 56, minCpu: 26, recCpu: 38, minRam: 6, recRam: 8 },
  nfs_shift_2009: { name: "Need for Speed: Shift", year: 2009, rating: "8.0/10", genre: "Racing", minGpu: 24, recGpu: 36, ultraGpu: 56, minCpu: 26, recCpu: 38, minRam: 6, recRam: 8 },
  blur_2010: { name: "Blur", year: 2010, rating: "8.2/10", genre: "Racing", minGpu: 24, recGpu: 36, ultraGpu: 56, minCpu: 26, recCpu: 38, minRam: 6, recRam: 8 },
  alpha_protocol: { name: "Alpha Protocol", year: 2010, rating: "7.5/10", genre: "Action RPG", minGpu: 26, recGpu: 38, ultraGpu: 58, minCpu: 28, recCpu: 40, minRam: 6, recRam: 8 },
  metro_2033_orig: { name: "Metro 2033 (Original)", year: 2010, rating: "8.5/10", genre: "FPS", minGpu: 26, recGpu: 40, ultraGpu: 60, minCpu: 28, recCpu: 42, minRam: 6, recRam: 8 },
  darksiders1: { name: "Darksiders", year: 2010, rating: "8.5/10", genre: "Action", minGpu: 26, recGpu: 38, ultraGpu: 58, minCpu: 28, recCpu: 40, minRam: 6, recRam: 8 },
  just_cause2: { name: "Just Cause 2", year: 2010, rating: "8.5/10", genre: "Action", minGpu: 26, recGpu: 40, ultraGpu: 60, minCpu: 28, recCpu: 42, minRam: 6, recRam: 8 },
  splinter_cell_conviction: { name: "Splinter Cell: Conviction", year: 2010, rating: "8.0/10", genre: "Stealth", minGpu: 26, recGpu: 40, ultraGpu: 60, minCpu: 28, recCpu: 42, minRam: 6, recRam: 8 },
  super_meat_boy: { name: "Super Meat Boy", year: 2010, rating: "9.0/10", genre: "Platformer", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  nfs_hot_pursuit_2010: { name: "Need for Speed: Hot Pursuit (2010)", year: 2010, rating: "8.4/10", genre: "Racing", minGpu: 26, recGpu: 38, ultraGpu: 58, minCpu: 28, recCpu: 40, minRam: 6, recRam: 8 },
  dead_rising2: { name: "Dead Rising 2", year: 2010, rating: "8.2/10", genre: "Action Horror", minGpu: 26, recGpu: 38, ultraGpu: 58, minCpu: 28, recCpu: 40, minRam: 6, recRam: 8 },
  driver_san_francisco: { name: "Driver: San Francisco", year: 2011, rating: "8.2/10", genre: "Racing", minGpu: 28, recGpu: 40, ultraGpu: 60, minCpu: 30, recCpu: 42, minRam: 8, recRam: 8 },
  crysis_2_orig: { name: "Crysis 2 (Original)", year: 2011, rating: "8.4/10", genre: "FPS", minGpu: 28, recGpu: 42, ultraGpu: 62, minCpu: 30, recCpu: 44, minRam: 6, recRam: 8 },
  the_witcher2: { name: "The Witcher 2: Assassins of Kings", year: 2011, rating: "8.8/10", genre: "RPG", minGpu: 28, recGpu: 42, ultraGpu: 62, minCpu: 30, recCpu: 44, minRam: 6, recRam: 8 },
  saints_row_third: { name: "Saints Row: The Third", year: 2011, rating: "8.5/10", genre: "Action", minGpu: 28, recGpu: 40, ultraGpu: 60, minCpu: 30, recCpu: 42, minRam: 8, recRam: 8 },
  darksiders2: { name: "Darksiders II", year: 2012, rating: "8.4/10", genre: "Action RPG", minGpu: 30, recGpu: 44, ultraGpu: 64, minCpu: 32, recCpu: 46, minRam: 8, recRam: 8 },
  spec_ops_line: { name: "Spec Ops: The Line", year: 2012, rating: "8.5/10", genre: "Shooter", minGpu: 30, recGpu: 44, ultraGpu: 64, minCpu: 32, recCpu: 46, minRam: 8, recRam: 8 },
  prototype2_2012: { name: "Prototype 2", year: 2012, rating: "7.8/10", genre: "Action", minGpu: 30, recGpu: 44, ultraGpu: 64, minCpu: 32, recCpu: 46, minRam: 8, recRam: 8 },
  dragon_dogma1: { name: "Dragon's Dogma: Dark Arisen", year: 2016, rating: "8.5/10", genre: "Action RPG", minGpu: 32, recGpu: 48, ultraGpu: 68, minCpu: 30, recCpu: 46, minRam: 8, recRam: 16 },
  kingdom_amalur: { name: "Kingdoms of Amalur: Reckoning", year: 2012, rating: "8.0/10", genre: "Action RPG", minGpu: 30, recGpu: 44, ultraGpu: 64, minCpu: 32, recCpu: 46, minRam: 8, recRam: 8 },
  state_of_decay1: { name: "State of Decay", year: 2013, rating: "8.0/10", genre: "Survival", minGpu: 32, recGpu: 46, ultraGpu: 66, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  metro_ll_orig: { name: "Metro: Last Light (Original)", year: 2013, rating: "8.6/10", genre: "FPS", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  crysis_3_orig: { name: "Crysis 3 (Original)", year: 2013, rating: "8.0/10", genre: "FPS", minGpu: 36, recGpu: 50, ultraGpu: 72, minCpu: 36, recCpu: 50, minRam: 8, recRam: 16 },
  dead_space_3: { name: "Dead Space 3", year: 2013, rating: "7.8/10", genre: "Horror", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  tomb_raider_2013_alt: { name: "Tomb Raider (2013)", year: 2013, rating: "8.8/10", genre: "Action Adventure", minGpu: 30, recGpu: 44, ultraGpu: 64, minCpu: 32, recCpu: 46, minRam: 8, recRam: 16 },
  ac_black_flag_alt: { name: "AC IV: Black Flag", year: 2013, rating: "8.8/10", genre: "Action Adventure", minGpu: 30, recGpu: 44, ultraGpu: 64, minCpu: 32, recCpu: 46, minRam: 8, recRam: 16 },
  shadow_warrior_2013: { name: "Shadow Warrior (2013)", year: 2013, rating: "8.0/10", genre: "FPS", minGpu: 30, recGpu: 44, ultraGpu: 64, minCpu: 32, recCpu: 46, minRam: 8, recRam: 16 },
  wolf_new_order: { name: "Wolfenstein: The New Order", year: 2014, rating: "8.6/10", genre: "FPS", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  wolf_old_blood: { name: "Wolfenstein: The Old Blood", year: 2015, rating: "8.2/10", genre: "FPS", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  shadow_warrior2: { name: "Shadow Warrior 2", year: 2016, rating: "8.4/10", genre: "FPS", minGpu: 36, recGpu: 52, ultraGpu: 72, minCpu: 34, recCpu: 50, minRam: 8, recRam: 16 },
  shadow_warrior3: { name: "Shadow Warrior 3", year: 2022, rating: "7.5/10", genre: "FPS", minGpu: 40, recGpu: 58, ultraGpu: 78, minCpu: 38, recCpu: 54, minRam: 8, recRam: 16 },
  vanquish_pc: { name: "Vanquish", year: 2017, rating: "8.4/10", genre: "Action", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  bayonetta_pc: { name: "Bayonetta", year: 2017, rating: "8.8/10", genre: "Action", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  darkwood_2017: { name: "Darkwood", year: 2017, rating: "8.6/10", genre: "Horror", minGpu: 22, recGpu: 34, ultraGpu: 50, minCpu: 24, recCpu: 36, minRam: 6, recRam: 8 },
  observer_2017: { name: "Observer", year: 2017, rating: "8.0/10", genre: "Horror", minGpu: 36, recGpu: 50, ultraGpu: 70, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  state_of_decay2: { name: "State of Decay 2", year: 2018, rating: "7.8/10", genre: "Survival", minGpu: 38, recGpu: 54, ultraGpu: 74, minCpu: 36, recCpu: 52, minRam: 8, recRam: 16 },
  conan_exiles: { name: "Conan Exiles", year: 2018, rating: "7.5/10", genre: "Survival", minGpu: 36, recGpu: 52, ultraGpu: 72, minCpu: 34, recCpu: 50, minRam: 8, recRam: 16 },
  darksiders3: { name: "Darksiders III", year: 2018, rating: "7.5/10", genre: "Action", minGpu: 38, recGpu: 54, ultraGpu: 74, minCpu: 36, recCpu: 52, minRam: 8, recRam: 16 },
  darksiders_genesis: { name: "Darksiders Genesis", year: 2019, rating: "8.0/10", genre: "Action", minGpu: 32, recGpu: 46, ultraGpu: 66, minCpu: 30, recCpu: 44, minRam: 8, recRam: 16 },
  astroneer: { name: "Astroneer", year: 2019, rating: "8.4/10", genre: "Sandbox", minGpu: 28, recGpu: 42, ultraGpu: 62, minCpu: 28, recCpu: 42, minRam: 8, recRam: 16 },
  green_hell: { name: "Green Hell", year: 2019, rating: "8.0/10", genre: "Survival", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 32, recCpu: 46, minRam: 8, recRam: 16 },
  blair_witch_2019: { name: "Blair Witch", year: 2019, rating: "7.0/10", genre: "Horror", minGpu: 36, recGpu: 50, ultraGpu: 70, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  katana_zero: { name: "Katana ZERO", year: 2019, rating: "8.8/10", genre: "Action", minGpu: 14, recGpu: 24, ultraGpu: 38, minCpu: 16, recCpu: 26, minRam: 4, recRam: 8 },
  art_of_rally: { name: "Art of Rally", year: 2020, rating: "8.4/10", genre: "Racing", minGpu: 28, recGpu: 42, ultraGpu: 60, minCpu: 28, recCpu: 42, minRam: 8, recRam: 16 },
  automobilista2: { name: "Automobilista 2", year: 2020, rating: "8.5/10", genre: "Racing Sim", minGpu: 36, recGpu: 52, ultraGpu: 72, minCpu: 34, recCpu: 50, minRam: 8, recRam: 16 },
  half_life_alyx: { name: "Half-Life: Alyx", year: 2020, rating: "9.2/10", genre: "VR FPS", minGpu: 44, recGpu: 62, ultraGpu: 84, minCpu: 42, recCpu: 58, minRam: 12, recRam: 16 },
  visage_2020: { name: "Visage", year: 2020, rating: "8.0/10", genre: "Horror", minGpu: 36, recGpu: 50, ultraGpu: 70, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  amnesia_rebirth: { name: "Amnesia: Rebirth", year: 2020, rating: "7.8/10", genre: "Horror", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 32, recCpu: 46, minRam: 8, recRam: 16 },
  dread_hunger: { name: "Dread Hunger", year: 2021, rating: "7.8/10", genre: "Survival", minGpu: 32, recGpu: 46, ultraGpu: 66, minCpu: 30, recCpu: 44, minRam: 8, recRam: 16 },
  dyson_sphere: { name: "Dyson Sphere Program", year: 2021, rating: "8.8/10", genre: "Automation", minGpu: 28, recGpu: 42, ultraGpu: 62, minCpu: 30, recCpu: 44, minRam: 8, recRam: 16 },
  tormented_souls: { name: "Tormented Souls", year: 2021, rating: "8.2/10", genre: "Horror", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 32, recCpu: 46, minRam: 8, recRam: 16 },
  riders_republic: { name: "Riders Republic", year: 2021, rating: "7.6/10", genre: "Sports", minGpu: 38, recGpu: 54, ultraGpu: 74, minCpu: 36, recCpu: 52, minRam: 8, recRam: 16 },
  elex2: { name: "ELEX II", year: 2022, rating: "7.2/10", genre: "Action RPG", minGpu: 40, recGpu: 56, ultraGpu: 76, minCpu: 38, recCpu: 54, minRam: 12, recRam: 16 },
  madison_horror: { name: "MADiSON", year: 2022, rating: "8.0/10", genre: "Horror", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 32, recCpu: 46, minRam: 8, recRam: 16 },
  mortal_assistant: { name: "The Mortuary Assistant", year: 2022, rating: "8.0/10", genre: "Horror", minGpu: 32, recGpu: 46, ultraGpu: 64, minCpu: 30, recCpu: 44, minRam: 8, recRam: 16 },
  iron_lung: { name: "Iron Lung", year: 2022, rating: "7.8/10", genre: "Horror", minGpu: 24, recGpu: 36, ultraGpu: 54, minCpu: 26, recCpu: 38, minRam: 8, recRam: 8 },
  signalis: { name: "Signalis", year: 2022, rating: "8.6/10", genre: "Survival Horror", minGpu: 26, recGpu: 40, ultraGpu: 58, minCpu: 28, recCpu: 42, minRam: 8, recRam: 8 },
  core_keeper: { name: "Core Keeper", year: 2022, rating: "8.4/10", genre: "Sandbox", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 8, recRam: 8 },
  sons_forest_alt: { name: "Sons of the Forest", year: 2023, rating: "8.5/10", genre: "Survival", minGpu: 42, recGpu: 60, ultraGpu: 80, minCpu: 40, recCpu: 56, minRam: 12, recRam: 16 },
  blasphemous1: { name: "Blasphemous", year: 2019, rating: "8.4/10", genre: "Metroidvania", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 4, recRam: 8 },
  blasphemous2: { name: "Blasphemous 2", year: 2023, rating: "8.6/10", genre: "Metroidvania", minGpu: 24, recGpu: 36, ultraGpu: 54, minCpu: 26, recCpu: 38, minRam: 8, recRam: 8 },
  amnesia_bunker: { name: "Amnesia: The Bunker", year: 2023, rating: "8.4/10", genre: "Horror", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 32, recCpu: 46, minRam: 8, recRam: 16 },
  ea_wrc_2023: { name: "EA Sports WRC", year: 2023, rating: "8.0/10", genre: "Racing", minGpu: 42, recGpu: 60, ultraGpu: 80, minCpu: 40, recCpu: 56, minRam: 12, recRam: 16 },
  talos_principle2: { name: "The Talos Principle 2", year: 2023, rating: "8.8/10", genre: "Puzzle", minGpu: 40, recGpu: 58, ultraGpu: 78, minCpu: 38, recCpu: 54, minRam: 12, recRam: 16 },
  ark_ascended: { name: "ARK: Survival Ascended", year: 2023, rating: "7.0/10", genre: "Survival", minGpu: 46, recGpu: 66, ultraGpu: 86, minCpu: 44, recCpu: 62, minRam: 16, recRam: 16 },
  dragon_dogma2: { name: "Dragon's Dogma 2", year: 2024, rating: "8.2/10", genre: "Action RPG", minGpu: 46, recGpu: 66, ultraGpu: 86, minCpu: 44, recCpu: 62, minRam: 16, recRam: 16 },
  nine_sols: { name: "Nine Sols", year: 2024, rating: "8.8/10", genre: "Metroidvania", minGpu: 24, recGpu: 38, ultraGpu: 56, minCpu: 26, recCpu: 40, minRam: 8, recRam: 8 },
  le_mans_ultimate: { name: "Le Mans Ultimate", year: 2024, rating: "8.0/10", genre: "Racing Sim", minGpu: 42, recGpu: 60, ultraGpu: 80, minCpu: 40, recCpu: 56, minRam: 12, recRam: 16 },
  stalker_2_orig: { name: "S.T.A.L.K.E.R. 2 (2024)", year: 2024, rating: "8.0/10", genre: "FPS", minGpu: 46, recGpu: 66, ultraGpu: 86, minCpu: 42, recCpu: 60, minRam: 16, recRam: 16 },
  indiana_jones_gc: { name: "Indiana Jones and the Great Circle", year: 2024, rating: "8.8/10", genre: "Action Adventure", minGpu: 46, recGpu: 66, ultraGpu: 86, minCpu: 44, recCpu: 62, minRam: 16, recRam: 16 },
  avowed_2025: { name: "Avowed", year: 2025, rating: "8.0/10", genre: "Action RPG", minGpu: 44, recGpu: 62, ultraGpu: 82, minCpu: 42, recCpu: 58, minRam: 16, recRam: 16 },
  split_fiction_2025: { name: "Split Fiction", year: 2025, rating: "9.0/10", genre: "Co-op Adventure", minGpu: 36, recGpu: 52, ultraGpu: 72, minCpu: 34, recCpu: 50, minRam: 8, recRam: 16 },
  kingdom_come_2_alt: { name: "Kingdom Come: Deliverance II (2025)", year: 2025, rating: "9.0/10", genre: "RPG", minGpu: 44, recGpu: 64, ultraGpu: 84, minCpu: 42, recCpu: 60, minRam: 16, recRam: 16 },
  doom_dark_ages: { name: "DOOM: The Dark Ages", year: 2025, rating: "8.8/10", genre: "FPS", minGpu: 48, recGpu: 68, ultraGpu: 88, minCpu: 44, recCpu: 62, minRam: 16, recRam: 16 },
  assassins_shadows_2025: { name: "Assassin's Creed Shadows (2025)", year: 2025, rating: "8.0/10", genre: "Action RPG", minGpu: 48, recGpu: 68, ultraGpu: 88, minCpu: 45, recCpu: 64, minRam: 16, recRam: 16 },
  mafia_old_country: { name: "Mafia: The Old Country", year: 2025, rating: "8.2/10", genre: "Action Adventure", minGpu: 42, recGpu: 60, ultraGpu: 80, minCpu: 40, recCpu: 56, minRam: 12, recRam: 16 },
  fable_2026_alt: { name: "Fable (2026)", year: 2026, rating: "8.2/10", genre: "Action RPG", minGpu: 46, recGpu: 66, ultraGpu: 86, minCpu: 44, recCpu: 62, minRam: 16, recRam: 16 },
  gta6_pc_2026: { name: "Grand Theft Auto VI (PC)", year: 2026, rating: "9.5/10", genre: "Open World", minGpu: 48, recGpu: 70, ultraGpu: 92, minCpu: 46, recCpu: 66, minRam: 16, recRam: 32 },
  pragmata_2026: { name: "Pragmata", year: 2026, rating: "8.2/10", genre: "Sci-Fi Action", minGpu: 44, recGpu: 64, ultraGpu: 84, minCpu: 42, recCpu: 60, minRam: 16, recRam: 16 },
  wolverine_2026_alt: { name: "Marvel's Wolverine (PC 2026)", year: 2026, rating: "8.6/10", genre: "Action", minGpu: 46, recGpu: 66, ultraGpu: 86, minCpu: 44, recCpu: 62, minRam: 16, recRam: 16 },
  // WWE Series
  wwe_jbi_2001: { name: "WWF SmackDown! Just Bring It", year: 2001, rating: "8.0/10", genre: "Wrestling", minGpu: 8, recGpu: 14, ultraGpu: 24, minCpu: 10, recCpu: 16, minRam: 4, recRam: 8 },
  wwe_sym_2002: { name: "WWE SmackDown! Shut Your Mouth", year: 2002, rating: "8.6/10", genre: "Wrestling", minGpu: 10, recGpu: 16, ultraGpu: 28, minCpu: 12, recCpu: 18, minRam: 4, recRam: 8 },
  wwe_hctp_2003: { name: "WWE SmackDown! Here Comes the Pain", year: 2003, rating: "9.2/10", genre: "Wrestling", minGpu: 10, recGpu: 18, ultraGpu: 30, minCpu: 12, recCpu: 20, minRam: 4, recRam: 8 },
  wwe_svr_2004: { name: "WWE SmackDown! vs. Raw", year: 2004, rating: "8.2/10", genre: "Wrestling", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  wwe_svr_2006: { name: "WWE SmackDown vs. Raw 2006", year: 2005, rating: "8.8/10", genre: "Wrestling", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  wwe_svr_2007: { name: "WWE SmackDown vs. Raw 2007", year: 2006, rating: "8.5/10", genre: "Wrestling", minGpu: 14, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 24, minRam: 4, recRam: 8 },
  wwe_svr_2008: { name: "WWE SmackDown vs. Raw 2008", year: 2007, rating: "7.8/10", genre: "Wrestling", minGpu: 16, recGpu: 24, ultraGpu: 40, minCpu: 18, recCpu: 26, minRam: 4, recRam: 8 },
  wwe_svr_2009: { name: "WWE SmackDown vs. Raw 2009", year: 2008, rating: "8.2/10", genre: "Wrestling", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 6, recRam: 8 },
  wwe_svr_2010: { name: "WWE SmackDown vs. Raw 2010", year: 2009, rating: "8.4/10", genre: "Wrestling", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  wwe_svr_2011: { name: "WWE SmackDown vs. Raw 2011", year: 2010, rating: "8.4/10", genre: "Wrestling", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  wwe_12: { name: "WWE '12", year: 2011, rating: "8.0/10", genre: "Wrestling", minGpu: 20, recGpu: 30, ultraGpu: 48, minCpu: 22, recCpu: 32, minRam: 6, recRam: 8 },
  wwe_13: { name: "WWE '13", year: 2012, rating: "8.5/10", genre: "Wrestling", minGpu: 22, recGpu: 32, ultraGpu: 50, minCpu: 24, recCpu: 34, minRam: 6, recRam: 8 },
  wwe_2k14: { name: "WWE 2K14", year: 2013, rating: "8.5/10", genre: "Wrestling", minGpu: 24, recGpu: 34, ultraGpu: 54, minCpu: 26, recCpu: 36, minRam: 6, recRam: 8 },
  wwe_2k15: { name: "WWE 2K15", year: 2014, rating: "7.0/10", genre: "Wrestling", minGpu: 26, recGpu: 38, ultraGpu: 58, minCpu: 28, recCpu: 40, minRam: 6, recRam: 8 },
  wwe_2k16: { name: "WWE 2K16", year: 2015, rating: "7.8/10", genre: "Wrestling", minGpu: 28, recGpu: 40, ultraGpu: 60, minCpu: 30, recCpu: 42, minRam: 8, recRam: 8 },
  wwe_2k17: { name: "WWE 2K17", year: 2016, rating: "7.5/10", genre: "Wrestling", minGpu: 30, recGpu: 42, ultraGpu: 62, minCpu: 32, recCpu: 44, minRam: 8, recRam: 8 },
  wwe_2k18: { name: "WWE 2K18", year: 2017, rating: "6.5/10", genre: "Wrestling", minGpu: 32, recGpu: 44, ultraGpu: 64, minCpu: 34, recCpu: 46, minRam: 8, recRam: 8 },
  wwe_2k19: { name: "WWE 2K19", year: 2018, rating: "8.0/10", genre: "Wrestling", minGpu: 32, recGpu: 46, ultraGpu: 66, minCpu: 34, recCpu: 48, minRam: 8, recRam: 8 },
  wwe_2k20: { name: "WWE 2K20", year: 2019, rating: "4.5/10", genre: "Wrestling", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 36, recCpu: 50, minRam: 8, recRam: 16 },
  wwe_2k22: { name: "WWE 2K22", year: 2022, rating: "8.0/10", genre: "Wrestling", minGpu: 38, recGpu: 52, ultraGpu: 72, minCpu: 38, recCpu: 52, minRam: 8, recRam: 16 },
  wwe_2k23: { name: "WWE 2K23", year: 2023, rating: "8.2/10", genre: "Wrestling", minGpu: 40, recGpu: 54, ultraGpu: 74, minCpu: 38, recCpu: 52, minRam: 8, recRam: 16 },
  wwe_2k26: { name: "WWE 2K26", year: 2026, rating: "8.3/10", genre: "Wrestling", minGpu: 42, recGpu: 58, ultraGpu: 78, minCpu: 40, recCpu: 54, minRam: 12, recRam: 16 },
  // NBA 2K Series
  nba2k1: { name: "NBA 2K1", year: 2000, rating: "8.0/10", genre: "Sports", minGpu: 8, recGpu: 14, ultraGpu: 24, minCpu: 10, recCpu: 16, minRam: 4, recRam: 8 },
  nba2k2: { name: "NBA 2K2", year: 2001, rating: "8.2/10", genre: "Sports", minGpu: 8, recGpu: 14, ultraGpu: 24, minCpu: 10, recCpu: 16, minRam: 4, recRam: 8 },
  nba2k3: { name: "NBA 2K3", year: 2002, rating: "8.4/10", genre: "Sports", minGpu: 10, recGpu: 16, ultraGpu: 28, minCpu: 12, recCpu: 18, minRam: 4, recRam: 8 },
  nba2k4: { name: "ESPN NBA Basketball (NBA 2K4)", year: 2003, rating: "8.6/10", genre: "Sports", minGpu: 10, recGpu: 16, ultraGpu: 28, minCpu: 12, recCpu: 18, minRam: 4, recRam: 8 },
  nba2k5: { name: "ESPN NBA 2K5", year: 2004, rating: "8.8/10", genre: "Sports", minGpu: 12, recGpu: 18, ultraGpu: 30, minCpu: 14, recCpu: 20, minRam: 4, recRam: 8 },
  nba2k6: { name: "NBA 2K6", year: 2005, rating: "8.0/10", genre: "Sports", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  nba2k7: { name: "NBA 2K7", year: 2006, rating: "8.2/10", genre: "Sports", minGpu: 14, recGpu: 22, ultraGpu: 36, minCpu: 16, recCpu: 24, minRam: 4, recRam: 8 },
  nba2k8: { name: "NBA 2K8", year: 2007, rating: "8.2/10", genre: "Sports", minGpu: 14, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 24, minRam: 4, recRam: 8 },
  nba2k9: { name: "NBA 2K9", year: 2008, rating: "8.2/10", genre: "Sports", minGpu: 16, recGpu: 24, ultraGpu: 40, minCpu: 18, recCpu: 26, minRam: 4, recRam: 8 },
  nba2k10: { name: "NBA 2K10", year: 2009, rating: "8.0/10", genre: "Sports", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 4, recRam: 8 },
  nba2k11: { name: "NBA 2K11", year: 2010, rating: "9.2/10", genre: "Sports", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 4, recRam: 8 },
  nba2k12: { name: "NBA 2K12", year: 2011, rating: "8.8/10", genre: "Sports", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 4, recRam: 8 },
  nba2k13: { name: "NBA 2K13", year: 2012, rating: "8.8/10", genre: "Sports", minGpu: 20, recGpu: 30, ultraGpu: 46, minCpu: 22, recCpu: 32, minRam: 6, recRam: 8 },
  nba2k14: { name: "NBA 2K14", year: 2013, rating: "8.5/10", genre: "Sports", minGpu: 22, recGpu: 32, ultraGpu: 50, minCpu: 24, recCpu: 34, minRam: 6, recRam: 8 },
  nba2k15: { name: "NBA 2K15", year: 2014, rating: "8.2/10", genre: "Sports", minGpu: 24, recGpu: 36, ultraGpu: 56, minCpu: 26, recCpu: 38, minRam: 6, recRam: 8 },
  nba2k16: { name: "NBA 2K16", year: 2015, rating: "8.5/10", genre: "Sports", minGpu: 26, recGpu: 38, ultraGpu: 58, minCpu: 28, recCpu: 40, minRam: 6, recRam: 8 },
  nba2k17: { name: "NBA 2K17", year: 2016, rating: "8.4/10", genre: "Sports", minGpu: 28, recGpu: 40, ultraGpu: 60, minCpu: 30, recCpu: 42, minRam: 8, recRam: 8 },
  nba2k18: { name: "NBA 2K18", year: 2017, rating: "7.8/10", genre: "Sports", minGpu: 30, recGpu: 42, ultraGpu: 62, minCpu: 32, recCpu: 44, minRam: 8, recRam: 8 },
  nba2k19: { name: "NBA 2K19", year: 2018, rating: "8.0/10", genre: "Sports", minGpu: 30, recGpu: 44, ultraGpu: 64, minCpu: 32, recCpu: 46, minRam: 8, recRam: 8 },
  nba2k20: { name: "NBA 2K20", year: 2019, rating: "7.0/10", genre: "Sports", minGpu: 32, recGpu: 46, ultraGpu: 66, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  nba2k21: { name: "NBA 2K21", year: 2020, rating: "7.2/10", genre: "Sports", minGpu: 34, recGpu: 48, ultraGpu: 68, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  nba2k22: { name: "NBA 2K22", year: 2021, rating: "7.4/10", genre: "Sports", minGpu: 36, recGpu: 50, ultraGpu: 70, minCpu: 36, recCpu: 50, minRam: 8, recRam: 16 },
  nba2k23: { name: "NBA 2K23", year: 2022, rating: "7.6/10", genre: "Sports", minGpu: 38, recGpu: 52, ultraGpu: 72, minCpu: 36, recCpu: 50, minRam: 8, recRam: 16 },
  // Mortal Kombat Series
  mk4_2000: { name: "Mortal Kombat 4", year: 2000, rating: "7.5/10", genre: "Fighting", minGpu: 8, recGpu: 14, ultraGpu: 24, minCpu: 10, recCpu: 16, minRam: 4, recRam: 8 },
  mk_deadly_alliance: { name: "Mortal Kombat: Deadly Alliance", year: 2002, rating: "8.2/10", genre: "Fighting", minGpu: 10, recGpu: 18, ultraGpu: 30, minCpu: 12, recCpu: 20, minRam: 4, recRam: 8 },
  mk_deception: { name: "Mortal Kombat: Deception", year: 2004, rating: "8.4/10", genre: "Fighting", minGpu: 12, recGpu: 20, ultraGpu: 34, minCpu: 14, recCpu: 22, minRam: 4, recRam: 8 },
  mk_shaolin_monks: { name: "Mortal Kombat: Shaolin Monks", year: 2005, rating: "8.0/10", genre: "Action", minGpu: 14, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 24, minRam: 4, recRam: 8 },
  mk_armageddon: { name: "Mortal Kombat: Armageddon", year: 2006, rating: "8.0/10", genre: "Fighting", minGpu: 14, recGpu: 22, ultraGpu: 38, minCpu: 16, recCpu: 24, minRam: 4, recRam: 8 },
  mk_vs_dc: { name: "Mortal Kombat vs. DC Universe", year: 2008, rating: "7.5/10", genre: "Fighting", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 6, recRam: 8 },
  mk9_2011: { name: "Mortal Kombat (2011 / Komplete Edition)", year: 2013, rating: "8.5/10", genre: "Fighting", minGpu: 24, recGpu: 36, ultraGpu: 56, minCpu: 26, recCpu: 38, minRam: 6, recRam: 8 },
  // PES / eFootball Series
  pes2013: { name: "Pro Evolution Soccer 2013", year: 2012, rating: "9.0/10", genre: "Sports", minGpu: 16, recGpu: 26, ultraGpu: 42, minCpu: 18, recCpu: 28, minRam: 4, recRam: 8 },
  pes2014: { name: "Pro Evolution Soccer 2014", year: 2013, rating: "6.5/10", genre: "Sports", minGpu: 22, recGpu: 32, ultraGpu: 50, minCpu: 24, recCpu: 34, minRam: 6, recRam: 8 },
  pes2015: { name: "Pro Evolution Soccer 2015", year: 2014, rating: "8.2/10", genre: "Sports", minGpu: 22, recGpu: 32, ultraGpu: 50, minCpu: 24, recCpu: 34, minRam: 6, recRam: 8 },
  pes2016: { name: "Pro Evolution Soccer 2016", year: 2015, rating: "8.4/10", genre: "Sports", minGpu: 24, recGpu: 34, ultraGpu: 52, minCpu: 26, recCpu: 36, minRam: 6, recRam: 8 },
  pes2017: { name: "Pro Evolution Soccer 2017", year: 2016, rating: "8.6/10", genre: "Sports", minGpu: 24, recGpu: 36, ultraGpu: 54, minCpu: 26, recCpu: 38, minRam: 6, recRam: 8 },
  pes2018: { name: "Pro Evolution Soccer 2018", year: 2017, rating: "8.2/10", genre: "Sports", minGpu: 26, recGpu: 38, ultraGpu: 56, minCpu: 28, recCpu: 40, minRam: 8, recRam: 8 },
  pes2019: { name: "Pro Evolution Soccer 2019", year: 2018, rating: "8.2/10", genre: "Sports", minGpu: 28, recGpu: 40, ultraGpu: 58, minCpu: 30, recCpu: 42, minRam: 8, recRam: 8 },
  pes2020: { name: "eFootball PES 2020", year: 2019, rating: "8.2/10", genre: "Sports", minGpu: 30, recGpu: 42, ultraGpu: 60, minCpu: 30, recCpu: 42, minRam: 8, recRam: 8 },
  efootball2022: { name: "eFootball 2022", year: 2021, rating: "4.0/10", genre: "Sports", minGpu: 30, recGpu: 44, ultraGpu: 62, minCpu: 30, recCpu: 44, minRam: 8, recRam: 16 },
  efootball2023: { name: "eFootball 2023", year: 2022, rating: "6.2/10", genre: "Sports", minGpu: 30, recGpu: 44, ultraGpu: 62, minCpu: 30, recCpu: 44, minRam: 8, recRam: 16 },
  efootball2024: { name: "eFootball 2024", year: 2023, rating: "6.5/10", genre: "Sports", minGpu: 32, recGpu: 46, ultraGpu: 64, minCpu: 32, recCpu: 46, minRam: 8, recRam: 16 },
  efootball2025: { name: "eFootball 2025", year: 2024, rating: "6.8/10", genre: "Sports", minGpu: 34, recGpu: 48, ultraGpu: 66, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  efootball2026: { name: "eFootball 2026", year: 2025, rating: "7.0/10", genre: "Sports", minGpu: 34, recGpu: 48, ultraGpu: 66, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  efootball2027: { name: "eFootball 2027", year: 2026, rating: "7.2/10", genre: "Sports", minGpu: 36, recGpu: 50, ultraGpu: 68, minCpu: 36, recCpu: 50, minRam: 8, recRam: 16 },
  // FIFA / EA Sports FC Series
  fifa14: { name: "FIFA 14", year: 2013, rating: "8.2/10", genre: "Sports", minGpu: 18, recGpu: 28, ultraGpu: 44, minCpu: 20, recCpu: 30, minRam: 4, recRam: 8 },
  fifa15: { name: "FIFA 15", year: 2014, rating: "8.2/10", genre: "Sports", minGpu: 22, recGpu: 32, ultraGpu: 50, minCpu: 24, recCpu: 34, minRam: 6, recRam: 8 },
  fifa16: { name: "FIFA 16", year: 2015, rating: "8.0/10", genre: "Sports", minGpu: 24, recGpu: 34, ultraGpu: 52, minCpu: 26, recCpu: 36, minRam: 6, recRam: 8 },
  fifa17: { name: "FIFA 17", year: 2016, rating: "8.2/10", genre: "Sports", minGpu: 26, recGpu: 36, ultraGpu: 54, minCpu: 28, recCpu: 38, minRam: 8, recRam: 8 },
  fifa18: { name: "FIFA 18", year: 2017, rating: "8.0/10", genre: "Sports", minGpu: 28, recGpu: 40, ultraGpu: 58, minCpu: 30, recCpu: 42, minRam: 8, recRam: 8 },
  fifa19: { name: "FIFA 19", year: 2018, rating: "8.2/10", genre: "Sports", minGpu: 28, recGpu: 40, ultraGpu: 60, minCpu: 30, recCpu: 42, minRam: 8, recRam: 8 },
  fifa20: { name: "FIFA 20", year: 2019, rating: "7.8/10", genre: "Sports", minGpu: 30, recGpu: 44, ultraGpu: 64, minCpu: 32, recCpu: 46, minRam: 8, recRam: 16 },
  fifa21: { name: "FIFA 21", year: 2020, rating: "7.6/10", genre: "Sports", minGpu: 32, recGpu: 46, ultraGpu: 66, minCpu: 34, recCpu: 48, minRam: 8, recRam: 16 },
  fifa22: { name: "FIFA 22", year: 2021, rating: "7.8/10", genre: "Sports", minGpu: 32, recGpu: 48, ultraGpu: 68, minCpu: 30, recCpu: 46, minRam: 8, recRam: 16 },
  fc24: { name: "EA Sports FC 24", year: 2023, rating: "7.8/10", genre: "Sports", minGpu: 36, recGpu: 52, ultraGpu: 72, minCpu: 36, recCpu: 50, minRam: 8, recRam: 16 },
  fc25: { name: "EA Sports FC 25", year: 2024, rating: "7.5/10", genre: "Sports", minGpu: 38, recGpu: 54, ultraGpu: 74, minCpu: 38, recCpu: 52, minRam: 8, recRam: 16 },
  fc26: { name: "EA Sports FC 26", year: 2025, rating: "7.8/10", genre: "Sports", minGpu: 38, recGpu: 54, ultraGpu: 74, minCpu: 38, recCpu: 52, minRam: 12, recRam: 16 },
};