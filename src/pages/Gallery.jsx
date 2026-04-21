import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Sonakshi & Kshittij", "Deeksha & Kushagra", "Shubham & Ishita", "Mayank & Nupur","Govind & Neha", "Sangeet","Haldi & Mehendi", "Wedding", "Stationary"];

const galleryImages = [
  // ================= SONAKSHI & KSHITTIJ =================
  { id: 101, type: "Sonakshi & Kshittij", title: "The Grand Entrance", url: "/451387301_1059950349043125_5878089034428039608_n.jpg", span: "big" },

  { id: 102, type: "Sonakshi & Kshittij", title: "Joyful Moments", url: "/452903497_2119676088407475_4384467762285335571_n.jpg" },

  { id: 103, type: "Sonakshi & Kshittij", title: "Bridal Elegance", url: "/452324432_1065038062027487_376055404854534387_n.jpg", span: "tall" },

  { id: 104, type: "Sonakshi & Kshittij", title: "Together Forever", url: "/453059743_1005189491094902_2435478526240675450_n.jpg" },

  { id: 105, type: "Sonakshi & Kshittij", title: "Mandap Vows", url: "/452911229_1494181041217114_822310427607617081_n.jpg", span: "wide" },

  { id: 106, type: "Sonakshi & Kshittij", title: "Divine Love", url: "/452998777_1000953651347787_4580914606437702700_n.jpg" },

  { id: 107, type: "Sonakshi & Kshittij", title: "A Symphony", url: "/452753576_1189582232131405_6420234480925666937_n.jpg", span: "tall" },

  // extra slots (reused for balance in layout)
  { id: 108, type: "Sonakshi & Kshittij", title: "Sangeet Night", url: "/451387301_1059950349043125_5878089034428039608_n.jpg" },

  { id: 109, type: "Sonakshi & Kshittij", title: "The Celebration", url: "/452903497_2119676088407475_4384467762285335571_n.jpg", span: "wide" },

  { id: 110, type: "Sonakshi & Kshittij", title: "Starlit Memories", url: "/452324432_1065038062027487_376055404854534387_n.jpg" },
  // ================= DEEKSHA & KUSHAGRA =================
  { id: 201, type: "Deeksha & Kushagra", title: "The Grand Entrance", url: "/470148589_18371399176112437_8723906688098298650_n.jpg", span: "big" },

  { id: 202, type: "Deeksha & Kushagra", title: "Joyful Moments", url: "/470237211_18371399026112437_5633906923693084463_n.jpg" },

  { id: 203, type: "Deeksha & Kushagra", title: "Bridal Elegance", url: "/470222273_18371399206112437_1358306078832984797_n.jpg", span: "tall" },

  { id: 204, type: "Deeksha & Kushagra", title: "Together Forever", url: "/470229622_18371399251112437_5411007614341434045_n.jpg" },

  { id: 205, type: "Deeksha & Kushagra", title: "Mandap Vows", url: "/470219878_18371399227112437_6391277100076919240_n.jpg", span: "wide" },

  { id: 206, type: "Deeksha & Kushagra", title: "Divine Love", url: "/470173393_18371399317112437_5731413860516054302_n.jpg" },

  { id: 207, type: "Deeksha & Kushagra", title: "A Symphony", url: "/470220004_18371399221112437_2751548642634444034_n.jpg", span: "tall" },

  { id: 208, type: "Deeksha & Kushagra", title: "Sangeet Night", url: "/470230743_18371399032112437_2949727232184434817_n.jpg" },

  { id: 209, type: "Deeksha & Kushagra", title: "The Celebration", url: "/470154861_18371398939112437_2697555250665180813_n.jpg", span: "wide" },

  { id: 210, type: "Deeksha & Kushagra", title: "Starlit Memories", url: "/470213783_18371399215112437_3963338170565215608_n.jpg" },

  // ================= SHUBHAM & ISHITA =================
  { id: 121, type: "Shubham & Ishita", title: "Morning Light", url: "/484560037_18037050659564205_1523875414461592684_n.jpg", span: "wide" },

  { id: 122, type: "Shubham & Ishita", title: "Flower Shower", url: "/484629079_18037050623564205_8814567322964109327_n.jpg" },

  { id: 123, type: "Shubham & Ishita", title: "Vibrant Haldi", url: "/484641350_18037050596564205_8250971420825536548_n.jpg", span: "tall" },

  { id: 124, type: "Shubham & Ishita", title: "Music & Smiles", url: "/484439984_18037050620564205_7557445845151407839_n.jpg" },

  { id: 125, type: "Shubham & Ishita", title: "Grand Celebration", url: "/484663895_18037050644564205_2880221078136409116_n.jpg", span: "big" },

  { id: 126, type: "Shubham & Ishita", title: "True Companions", url: "/484488840_18037050605564205_5394644201295843721_n.jpg" },

  { id: 127, type: "Shubham & Ishita", title: "Phera Rituals", url: "/484651988_18037050650564205_7064157340609785073_n.jpg", span: "tall" },

  { id: 128, type: "Shubham & Ishita", title: "Joyous Tears", url: "/484630273_18037050647564205_1809753502753770032_n.jpg" },

  { id: 129, type: "Shubham & Ishita", title: "Reception Night", url: "/484644944_18037050668564205_3724916698565357615_n.jpg", span: "wide" },

  // reused for layout balance (since 9 images provided)
  { id: 130, type: "Shubham & Ishita", title: "Under the Stars", url: "/484663895_18037050644564205_2880221078136409116_n.jpg" },
  // ================= MAYANK & NUPUR =================
  { id: 131, type: "Mayank & Nupur", title: "The Beginning", url: "/470202468_18476691715015732_5802110570547050763_n.jpg", span: "tall" },

  { id: 132, type: "Mayank & Nupur", title: "Laughter", url: "/470142793_18476691046015732_6361693608501176284_n.jpg" },

  { id: 133, type: "Mayank & Nupur", title: "Sartorial Elegance", url: "/470201902_18476691538015732_4433417353851182192_n.jpg", span: "wide" },

  { id: 134, type: "Mayank & Nupur", title: "Classic Love", url: "/470220251_18476690827015732_7110228711125393677_n.jpg" },

  { id: 135, type: "Mayank & Nupur", title: "Togetherness", url: "/470194238_18476691052015732_5244786981716903491_n.jpg", span: "tall" },

  { id: 136, type: "Mayank & Nupur", title: "Perfect Match", url: "/470142199_18476691100015732_7597609011412438755_n.jpg" },

  { id: 137, type: "Mayank & Nupur", title: "Blessings", url: "/470186032_18476691682015732_154485289098775569_n.jpg", span: "big" },

  { id: 138, type: "Mayank & Nupur", title: "Ceremony", url: "/470131095_18476691010015732_5172454435562025838_n.jpg" },

  { id: 139, type: "Mayank & Nupur", title: "Lights & Decor", url: "/470207277_18476690833015732_5351932752920607369_n.jpg", span: "wide" },

  { id: 141, type: "Govind & Neha", title: "The Grand Entrance", url: "/461866127_1056329486283586_5041639952842795894_n.jpg", span: "big" },

  { id: 142, type: "Govind & Neha", title: "Joyful Moments", url: "/461975197_2017957651993095_4156163897043915895_n.jpg" },

  { id: 143, type: "Govind & Neha", title: "Bridal Elegance", url: "/461770521_499055942957831_1841786193369063188_n.jpg", span: "tall" },

  // reused for layout balance (since 9 images provided)
  { id: 140, type: "Mayank & Nupur", title: "The Send Off", url: "/470202468_18476691715015732_5802110570547050763_n.jpg" },
  // ================= HALDI =================
  { id: 1, type: "Haldi & Mehendi", title: "Sunshine Glow", url: "/ANKITA_HARSH_HALDI-1389.jpg", span: "tall" },
  { id: 2, type: "Haldi & Mehendi", title: "Golden Rituals", url: "/ANKITA_HARSH_HALDI-1619.jpg" },
  { id: 3, type: "Haldi & Mehendi", title: "Turmeric Bliss", url: "/ANKITA_HARSH_HALDI-1682.jpg" },
  { id: 4, type: "Haldi & Mehendi", title: "Sacred Yellow", url: "/ANKITA_HARSH_HALDI-1684.jpg", span: "wide" },
  { id: 5, type: "Haldi & Mehendi", title: "Yellow Vibes", url: "/ANKITA_HARSH_HALDI-1708.jpg" },
  { id: 6, type: "Haldi & Mehendi", title: "Haldi Celebration", url: "/ANKITA_HARSH_HALDI-1717.jpg" },
  { id: 7, type: "Haldi & Mehendi", title: "Bright Blessings", url: "/ANKITA_HARSH_HALDI-1726.jpg", span: "tall" },
  { id: 8, type: "Haldi & Mehendi", title: "Joyful Moments", url: "/ANKITA_HARSH_HALDI-1730.jpg" },
  { id: 9, type: "Haldi & Mehendi", title: "Traditional Glow", url: "/ANKITA_HARSH_HALDI-1817.jpg", span: "wide" },
  { id: 10, type: "Haldi & Mehendi", title: "Haldi Highlights", url: "/ANKITA_HARSH_HALDI-2112-2.jpg" },

  // ================= MEHENDI =================
  { id: 11, type: "Haldi & Mehendi", title: "Henna Artistry", url: "/ANKITA_HARSH_MEHANDI-1950.jpg", span: "tall" },
  { id: 12, type: "Haldi & Mehendi", title: "Intricate Patterns", url: "/ANKITA_HARSH_MEHANDI-2229.jpg" },
  { id: 13, type: "Haldi & Mehendi", title: "Bridal Mehndi", url: "/ANKITA_HARSH_MEHANDI-3169.jpg" },
  { id: 14, type: "Haldi & Mehendi", title: "Color & Tradition", url: "/ANKITA_HARSH_MEHANDI-3641.jpg", span: "wide" },
  { id: 15, type: "Haldi & Mehendi", title: "Heritage Designs", url: "/ANKITA_HARSH_MEHANDI-3958.jpg" },
  { id: 16, type: "Haldi & Mehendi", title: "Mehendi Magic", url: "/ANKITA_HARSH_MEHANDI-3989.jpg", span: "tall" },
  { id: 17, type: "Haldi & Mehendi", title: "Joyful Henna", url: "/ANKITA_HARSH_MEHANDI-4090.jpg" },
  { id: 18, type: "Haldi & Mehendi", title: "Art & Elegance", url: "/ANKITA_HARSH_MEHANDI-4097.jpg", span: "wide" },
  { id: 19, type: "Haldi & Mehendi", title: "Pre-Wedding Glow", url: "/ANKITA_HARSH_MEHANDI-4275.jpg" },
  { id: 20, type: "Haldi & Mehendi", title: "Mehendi Moments", url: "/ANKITA_HARSH_MEHANDI-4802.jpg" },

  // ================= SANGEET =================
  { id: 21, type: "Sangeet", title: "Rhythm & Joy", url: "/ANKITA_HARSH_SANGEET-1014.jpg", span: "tall" },
  { id: 22, type: "Sangeet", title: "Celebration Night", url: "/ANKITA_HARSH_SANGEET-1048.jpg" },
  { id: 23, type: "Sangeet", title: "Dance & Lights", url: "/ANKITA_HARSH_SANGEET-1170.jpg" },
  { id: 24, type: "Sangeet", title: "Stage Performance", url: "/ANKITA_HARSH_SANGEET-1489.jpg", span: "wide" },
  { id: 25, type: "Sangeet", title: "Glam Night", url: "/ANKITA_HARSH_SANGEET-1797-Enhanced-NR.jpg" },
  { id: 26, type: "Sangeet", title: "Energy & Beats", url: "/ANKITA_HARSH_SANGEET-1996.jpg", span: "tall" },
  { id: 27, type: "Sangeet", title: "Grand Celebration", url: "/ANKITA_HARSH_SANGEET-3070.jpg" },
  { id: 28, type: "Sangeet", title: "Musical Vibes", url: "/ANKITA_HARSH_SANGEET-3705.jpg", span: "wide" },
  { id: 29, type: "Sangeet", title: "Night of Dance", url: "/ANKITA_HARSH_SANGEET-5380.jpg" },
  { id: 30, type: "Sangeet", title: "Sangeet Highlights", url: "/ANKITA_HARSH_SANGEET-6504.jpg" },

  // ================= WEDDING =================
  // { id: 31, type: "Wedding", title: "The Royal Vow", url: "/wedding1.jpeg", span: "big" },
  // { id: 32, type: "Wedding", title: "Sacred Union", url: "/wedding2.jpeg" },
  // { id: 33, type: "Wedding", title: "Eternal Promises", url: "/wedding3.jpeg", span: "tall" },
  // { id: 34, type: "Wedding", title: "Mandap Moments", url: "/wedding4.jpeg" },
  // { id: 35, type: "Wedding", title: "Forever Begins", url: "/wedding5.jpeg" },
  // { id: 36, type: "Wedding", title: "Wedding Bliss", url: "/wedding6.jpeg", span: "wide" },
  // { id: 37, type: "Wedding", title: "Sacred Ceremony", url: "/wedding7.jpeg" },
  // { id: 38, type: "Wedding", title: "Divine Rituals", url: "/wedding8.jpeg", span: "tall" },
  // { id: 39, type: "Wedding", title: "Timeless Love", url: "/wedding9.jpeg" },
  // { id: 40, type: "Wedding", title: "Grand Finale", url: "/wedding10.jpeg", span: "wide" },
  // { id: 41, type: "Wedding", title: "Sacred Moments", url: "/ANKITA_HARSH_WEDDING-3159.jpg" },
  { id: 42, type: "Wedding", title: "Golden Rituals", url: "/ANKITA_HARSH_WEDDING-3746.jpg" },
  // { id: 43, type: "Wedding", title: "Blessed Union", url: "/ANKITA_HARSH_WEDDING-4867.jpg" },
  { id: 44, type: "Wedding", title: "Vows of Forever", url: "/ANKITA_HARSH_WEDDING-5930.jpg" },
  // { id: 45, type: "Wedding", title: "Sacred Traditions", url: "/ANKITA_HARSH_WEDDING-6462.jpg" },
  // { id: 46, type: "Wedding", title: "Ceremony of Love", url: "/ANKITA_HARSH_WEDDING-6839.jpg" },
  // { id: 47, type: "Wedding", title: "Hearts United", url: "/ANKITA_HARSH_WEDDING-7128.jpg" },
  // { id: 48, type: "Wedding", title: "Divine Blessings", url: "/ANKITA_HARSH_WEDDING-7142.jpg" },
  // { id: 49, type: "Wedding", title: "Joyful Promises", url: "/ANKITA_HARSH_WEDDING-7303.jpg" },
  // { id: 50, type: "Wedding", title: "Sacred Celebration", url: "/ANKITA_HARSH_WEDDING-7429.jpg" },
  // { id: 51, type: "Wedding", title: "Forever Together", url: "/ANKITA_HARSH_WEDDING-7533.jpg" },
  { id: 52, type: "Wedding", title: "Captured Memories", url: "/IMG_0024.PNG" },
  // ================= WEDDING THEMES =================
{ 
  id: 501, 
  type: "Wedding", 
  title: "Bold Wedding Palette", 
  url: "/%F0%9F%93%8CSave%20This%20for%20Your%20Wedding%20Vision%20BoardHere%E2%80%99s%20Your%20Sign%20To%20Ditch%20The%20Boring%20ShadesBecause%20Your%202.jpg", 
  span: "tall" 
},

{ 
  id: 502, 
  type: "Wedding", 
  title: "Modern Color Story", 
  url: "/%F0%9F%93%8CSave%20This%20for%20Your%20Wedding%20Vision%20BoardHere%E2%80%99s%20Your%20Sign%20To%20Ditch%20The%20Boring%20ShadesBecause%20Your%206.jpg" 
},

{ 
  id: 503, 
  type: "Wedding", 
  title: "Vibrant Celebration", 
  url: "/%F0%9F%93%8CSave%20This%20for%20Your%20Wedding%20Vision%20BoardHere%E2%80%99s%20Your%20Sign%20To%20Ditch%20The%20Boring%20ShadesBecause%20Your%203.jpg" 
},

{ 
  id: 504, 
  type: "Wedding", 
  title: "Luxury Wedding Mood", 
  url: "/%F0%9F%93%8CSave%20This%20for%20Your%20Wedding%20Vision%20BoardHere%E2%80%99s%20Your%20Sign%20To%20Ditch%20The%20Boring%20ShadesBecause%20Your%205.jpg", 
  span: "wide" 
},

{ 
  id: 505, 
  type: "Wedding", 
  title: "Statement Decor", 
  url: "/%F0%9F%93%8CSave%20This%20for%20Your%20Wedding%20Vision%20BoardHere%E2%80%99s%20Your%20Sign%20To%20Ditch%20The%20Boring%20ShadesBecause%20Your%207.jpg" 
},

{ 
  id: 506, 
  type: "Wedding", 
  title: "Elegant Wedding Vibes", 
  url: "/%F0%9F%93%8CSave%20This%20for%20Your%20Wedding%20Vision%20BoardHere%E2%80%99s%20Your%20Sign%20To%20Ditch%20The%20Boring%20ShadesBecause%20Your%204.jpg", 
  span: "tall" 
},

  // ================= WEDDING DECOR =================
{ 
  id: 201, 
  type: "Wedding", 
  title: "Magical Night Setup", 
  url: "/From moody to magical, romantic to radiant—night weddings have a charm of their own, and the rig 5.jpg", 
  span: "tall" 
},
{ 
  id: 202, 
  type: "Wedding", 
  title: "Romantic Lighting", 
  url: "/From moody to magical, romantic to radiant—night weddings have a charm of their own, and the rig.jpg" 
},
{ 
  id: 203, 
  type: "Wedding", 
  title: "Radiant Ambience", 
  url: "/From moody to magical, romantic to radiant—night weddings have a charm of their own, and the rig 8.jpg" 
},
{ 
  id: 204, 
  type: "Wedding", 
  title: "Dreamy Decor", 
  url: "/From moody to magical, romantic to radiant—night weddings have a charm of their own, and the rig 3.jpg", 
  span: "wide" 
},
{ 
  id: 205, 
  type: "Wedding", 
  title: "Elegant Night Vibes", 
  url: "/From moody to magical, romantic to radiant—night weddings have a charm of their own, and the rig 6.jpg" 
},
{ 
  id: 206, 
  type: "Wedding", 
  title: "Floral Illumination", 
  url: "/From moody to magical, romantic to radiant—night weddings have a charm of their own, and the rig 7.jpg", 
  span: "tall" 
},
{ 
  id: 207, 
  type: "Wedding", 
  title: "Grand Celebration Setup", 
  url: "/From moody to magical, romantic to radiant—night weddings have a charm of their own, and the rig 10.jpg" 
},
{ 
  id: 208, 
  type: "Wedding", 
  title: "Luxury Wedding Scene", 
  url: "/From moody to magical, romantic to radiant—night weddings have a charm of their own, and the rig 9.jpg", 
  span: "wide" 
},
  // ================= HALDI DECOR =================
// ================= HALDI DECOR =================
{ id: 301, type: "Haldi & Mehendi", title: "Vibrant Haldi", url: "/If%20there%E2%80%99s%20one%20function%20you%20shouldn%E2%80%99t%20skip,%20it%E2%80%99s%20haldi%20with%20amazing%20decor%20themes.%20The%20madness.%20T%203.jpg", span: "tall" },

{ id: 302, type: "Haldi & Mehendi", title: "Festive Energy", url: "/If%20there%E2%80%99s%20one%20function%20you%20shouldn%E2%80%99t%20skip,%20it%E2%80%99s%20haldi%20with%20amazing%20decor%20themes.%20The%20madness.%20T%204.jpg" },

{ id: 303, type: "Haldi & Mehendi", title: "Haldi Celebration", url: "/If%20there%E2%80%99s%20one%20function%20you%20shouldn%E2%80%99t%20skip,%20it%E2%80%99s%20haldi%20with%20amazing%20decor%20themes.%20The%20madness.%20T%205.jpg" },

{ id: 304, type: "Haldi & Mehendi", title: "Terracotta Grandeur", url: "/TERRACOTTA%20REVERIEA%20celebration%20wrapped%20in%20saffron%20light%20and%20layered%20in%20ritual.Cascading%20canopie%2010.jpg", span: "wide" },

{ id: 305, type: "Haldi & Mehendi", title: "Canopy Setup", url: "/TERRACOTTA%20REVERIEA%20celebration%20wrapped%20in%20saffron%20light%20and%20layered%20in%20ritual.Cascading%20canopie%202.jpg" },

{ id: 306, type: "Haldi & Mehendi", title: "Saffron Vibes", url: "/TERRACOTTA%20REVERIEA%20celebration%20wrapped%20in%20saffron%20light%20and%20layered%20in%20ritual.Cascading%20canopie%206.jpg", span: "tall" },

{ id: 307, type: "Haldi & Mehendi", title: "Decor Layers", url: "/TERRACOTTA%20REVERIEA%20celebration%20wrapped%20in%20saffron%20light%20and%20layered%20in%20ritual.Cascading%20canopie%207.jpg" },

{ id: 308, type: "Haldi & Mehendi", title: "Terracotta Theme", url: "/TERRACOTTA%20REVERIEA%20celebration%20wrapped%20in%20saffron%20light%20and%20layered%20in%20ritual.Cascading%20canopie%208.jpg" },

// { id: 309, type: "Haldi Decor", title: "Golden Decor", url: "/Golden%20d%C3%A9cor,%20blooming%20marigolds,%20and%20joyful%20traditions%20%E2%80%93%20because%20a%20Haldi%20ceremony%20deserves%20to%20s%202.jpg", span: "wide" },

// { id: 310, type: "Haldi Decor", title: "Marigold Bliss", url: "/Golden%20d%C3%A9cor,%20blooming%20marigolds,%20and%20joyful%20traditions%20%E2%80%93%20because%20a%20Haldi%20ceremony%20deserves%20to%20s%203.jpg" },

// { id: 311, type: "Haldi Decor", title: "Joyful Setup", url: "/Golden%20d%C3%A9cor,%20blooming%20marigolds,%20and%20joyful%20traditions%20%E2%80%93%20because%20a%20Haldi%20ceremony%20deserves%20to%20s%205.jpg" },

// { id: 312, type: "Haldi Decor", title: "Sunlit Moments", url: "/Golden%20d%C3%A9cor,%20blooming%20marigolds,%20and%20joyful%20traditions%20%E2%80%93%20because%20a%20Haldi%20ceremony%20deserves%20to%20s%206.jpg", span: "tall" },
  // ================= HALDI & MEHENDI THEMES =================
{ 
  id: 401, 
  type: "Haldi & Mehendi", 
  title: "Sunlit Theme Vibes", 
  url: "/Haldi%20%26%20Mehendi%20Themes%20for%202025%E2%80%932026%20%F0%9F%92%9B%F0%9F%8C%BFFrom%20sun-drenched%20souks%20to%20matcha-green%20meadows,%20the%20Ha%204.jpg", 
  span: "tall" 
},

{ 
  id: 402, 
  type: "Haldi & Mehendi", 
  title: "Mehendi Magic", 
  url: "/Mehendi%20magic,%20captured%20in%204%20unique%20themes.Swipe%20through%20and%20tell%20us%E2%80%94which%20one%20steals%20your%20heart%203.jpg" 
},

{ 
  id: 403, 
  type: "Haldi & Mehendi", 
  title: "Vibrant Moments", 
  url: "/Mehendi%20magic,%20captured%20in%204%20unique%20themes.Swipe%20through%20and%20tell%20us%E2%80%94which%20one%20steals%20your%20heart%202.jpg" 
},

{ 
  id: 404, 
  type: "Haldi & Mehendi", 
  title: "Colorful Celebrations", 
  url: "/Mehendi%20magic,%20captured%20in%204%20unique%20themes.Swipe%20through%20and%20tell%20us%E2%80%94which%20one%20steals%20your%20heart%204.jpg", 
  span: "wide" 
},

{ 
  id: 405, 
  type: "Haldi & Mehendi", 
  title: "Golden Green Fusion", 
  url: "/Haldi%20%26%20Mehendi%20Themes%20for%202025%E2%80%932026%20%F0%9F%92%9B%F0%9F%8C%BFFrom%20sun-drenched%20souks%20to%20matcha-green%20meadows,%20the%20Ha%203.jpg" 
},

{ 
  id: 406, 
  type: "Haldi & Mehendi", 
  title: "Modern Haldi Setup", 
  url: "/Haldi%20%26%20Mehendi%20Themes%20for%202025%E2%80%932026%20%F0%9F%92%9B%F0%9F%8C%BFFrom%20sun-drenched%20souks%20to%20matcha-green%20meadows,%20the%20Ha.jpg" 
},

{ 
  id: 407, 
  type: "Haldi & Mehendi", 
  title: "Signature Mehendi Style", 
  url: "/Mehendi%20magic,%20captured%20in%204%20unique%20themes.Swipe%20through%20and%20tell%20us%E2%80%94which%20one%20steals%20your%20heart.jpg" 
},

{ 
  id: 408, 
  type: "Haldi & Mehendi", 
  title: "Trendy Celebration Look", 
  url: "/Haldi%20%26%20Mehendi%20Themes%20for%202025%E2%80%932026%20%F0%9F%92%9B%F0%9F%8C%BFFrom%20sun-drenched%20souks%20to%20matcha-green%20meadows,%20the%20Ha%205.jpg", 
  span: "tall" 
},

{ 
  id: 409, 
  type: "Haldi & Mehendi", 
  title: "Elegant Theme Setup", 
  url: "/Haldi%20%26%20Mehendi%20Themes%20for%202025%E2%80%932026%20%F0%9F%92%9B%F0%9F%8C%BFFrom%20sun-drenched%20souks%20to%20matcha-green%20meadows,%20the%20Ha%202.jpg" 
},
  
  
  
  { id: 53, type: "Stationary", title: "Stationary works", url: "/sat1.jpeg", span: "wide" },
  { id: 54, type: "Stationary", title: "Stationary Items", url: "/sat2.jpeg" },
];

const typeColors = {
  "Sonakshi & Kshittij": "#D4AF37",
  "Deeksha & Kushagra": "#D4AF37",
  "Shubham & Ishita": "#D4AF37",
  "Mayank & Nupur": "#D4AF37",
  "Govind & Neha": "#D4AF37",
  Haldi: "#c9a84c",
  Mehendi: "#290000",
  Sangeet: "#290000",
  Wedding: "#290000",
  Stationary: "#a07030",
};

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState(searchParams.get("category") || "All");
  const [lightbox, setLightbox] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = filter === "All"
    ? galleryImages
    : galleryImages.filter(img => img.type === filter);

  const lbIdx = lightbox ? filtered.findIndex(i => i.id === lightbox.id) : -1;

  const heroData = {
    "All": { eyebrow: "A Legacy of Celebrations", title: "Our Visual Poetry", subtitle: "A curated collection of moments that define the art of wedding planning at Vadhaiyaan." },
    "Sonakshi & Kshittij": { eyebrow: "A Tale of True Love", title: "Sonakshi & Kshittij", subtitle: "A symphony of elegance, laughter, and timeless devotion." },
    "Deeksha & Kushagra": { eyebrow: "Two Souls, One Heart", title: "Deeksha & Kushagra", subtitle: "Where royal traditions meet modern romance in perfect harmony." },
    "Shubham & Ishita": { eyebrow: "Destined Together", title: "Shubham & Ishita", subtitle: "A grand celebration filled with vibrant colors and joyous tears." },
    "Mayank & Nupur": { eyebrow: "Forever Begins", title: "Mayank & Nupur", subtitle: "A classic love story painted with sartorial elegance and perfect togetherness." },
    "Govind & Neha": {
  eyebrow: "A Timeless Union",
  title: "Govind & Neha",
  subtitle: "A beautiful journey of love, laughter, and cherished moments captured forever."
},
  };

  const currentHero = heroData[filter] || { eyebrow: "Our Portfolio", title: filter + " Moments", subtitle: `Explore the magic of ${filter} ceremonies.` };

  const getHeroImg = () => {
    if (filter === "All" || !heroData[filter]) return null;
    const firstImg = galleryImages.find(img => img.type === filter);
    return firstImg ? firstImg.url : null;
  };

  return (
    <div className="gallery-page">
      <style>{`
        .gallery-page {
          background: #050203;
          color: #fdfdfb;
          min-height: 100vh;
          font-family: 'Jost', sans-serif;
        }

        /* Hero Section */
        .gallery-hero {
          height: 70vh;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #000;
        }

        .hero-mesh {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(circle at 20% 30%, rgba(41, 0, 0, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
            rgba(5, 2, 3, 0.85);
          z-index: 1;
        }

        .hero-floating-elements {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 2;
        }

        .hero-content {
          position: relative;
          z-index: 5;
          text-align: center;
          max-width: 800px;
          padding: 0 2rem;
        }

        .hero-eyebrow {
          font-family: 'Playfair Display', serif;
          font-size: 1.2rem;
          color: #D4AF37;
          font-style: italic;
          display: block;
          margin-bottom: 1rem;
          letter-spacing: 0.2em;
        }

        .hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3rem, 10vw, 7rem);
          line-height: 0.9;
          font-weight: 300;
          margin-bottom: 2rem;
        }

        .hero-title span {
          color: #D4AF37;
          display: block;
          font-style: italic;
        }

        /* Filter Bar */
        .filter-nav {
          position: sticky;
          top: 0;
          z-index: 100;
          padding: 1.5rem 0;
          background: rgba(5, 2, 3, 0.8);
          backdrop-filter: blur(15px);
          border-bottom: 1px solid rgba(212, 175, 55, 0.1);
          transition: all 0.4s ease;
        }

        .filter-nav.scrolled {
          padding: 1rem 0;
          background: rgba(5, 2, 3, 0.95);
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .filter-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .filter-container {
             flex-wrap: nowrap;
             justify-content: flex-start;
             overflow-x: auto;
             padding: 0 1rem;
             -ms-overflow-style: none;
             scrollbar-width: none;
          }
          .filter-container::-webkit-scrollbar {
             display: none;
          }
          .filter-btn {
             flex-shrink: 0;
          }
        }

        .filter-btn {
          background: transparent;
          border: 1px solid rgba(212, 175, 55, 0.2);
          color: rgba(255, 255, 255, 0.6);
          padding: 0.6rem 1.5rem;
          border-radius: 50px;
          font-family: 'Jost', sans-serif;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .filter-btn:hover {
          border-color: #D4AF37;
          color: #fff;
        }

        .filter-btn.active {
          background: #D4AF37;
          color: #000;
          border-color: #D4AF37;
          font-weight: 600;
        }

        /* Masonry Grid */
        .gallery-container {
          max-width: 1600px;
          margin: 4rem auto;
          padding: 0 2rem;
        }

        .masonry-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 250px;
          gap: 1.5rem;
        }

        .grid-item {
          position: relative;
          overflow: hidden;
          border-radius: 8px;
          cursor: pointer;
          background: #1a1a1a;
        }

        .grid-item.tall { grid-row: span 2; }
        .grid-item.wide { grid-column: span 2; }
        .grid-item.big { grid-column: span 2; grid-row: span 2; }

        .item-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s ease;
        }

        .grid-item:hover .item-image {
          transform: scale(1.1);
          filter: brightness(0.8) contrast(1.1);
        }

        .item-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.4) 100%);
          opacity: 0;
          transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 2.5rem 2rem;
          border: 1px solid transparent;
        }

        .grid-item:hover .item-overlay {
          opacity: 1;
          background: linear-gradient(to top, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.5) 100%);
          border: 1px solid rgba(212, 175, 55, 0.2);
        }

        .item-border-inner {
          position: absolute;
          inset: 15px;
          border: 1px solid rgba(212, 175, 55, 0);
          transition: border 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
          z-index: 10;
        }

        .grid-item:hover .item-border-inner {
          border: 1px solid rgba(212, 175, 55, 0.6);
        }

        .item-type {
          font-family: 'Jost', sans-serif;
          font-size: 0.75rem;
          color: #D4AF37;
          text-transform: uppercase;
          letter-spacing: 0.3em;
          margin-bottom: 0.8rem;
          transform: translateY(30px);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, opacity 0.5s ease;
          opacity: 0;
        }

        .item-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2rem;
          font-style: italic;
          color: #fff;
          transform: translateY(30px);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, opacity 0.5s ease;
          opacity: 0;
          text-shadow: 0 4px 20px rgba(0,0,0,0.8);
          line-height: 1.1;
        }

        .grid-item:hover .item-type,
        .grid-item:hover .item-title {
          transform: translateY(0);
          opacity: 1;
        }

        /* Lightbox */
        .lightbox {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(0,0,0,0.98);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .lightbox-content {
          max-width: 1200px;
          width: 100%;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .lightbox-img {
          width: auto;
          max-width: 100%;
          max-height: 75vh;
          object-fit: contain;
          box-shadow: 0 30px 100px rgba(0,0,0,0.8);
        }

        .lightbox-close {
          position: fixed;
          top: 2rem;
          right: 2rem;
          background: rgba(255, 255, 255, 0.1);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #fff;
          font-size: 1.5rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1100;
          transition: all 0.3s ease;
        }

        .lightbox-close:hover {
          background: #D4AF37;
          color: #000;
          border-color: #D4AF37;
        }

        .lightbox-footer {
          margin-top: 2rem;
          width: 100%;
          max-width: 900px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 1rem;
        }

        .lightbox-info h3 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.5rem, 5vw, 2.5rem);
          font-style: italic;
          margin: 0;
        }

        .lightbox-nav-desktop {
          display: none;
        }

        /* Desktop Optimization: Floating Side Buttons */
        @media (min-width: 1024px) {
          .lightbox-nav-desktop {
            display: block;
          }
          
          .nav-btn-floating {
            position: fixed;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(212, 175, 55, 0.2);
            color: #D4AF37;
            width: 70px;
            height: 70px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            font-size: 1.5rem;
            z-index: 1100;
          }

          .nav-btn-floating:hover:not(:disabled) {
            background: #D4AF37;
            color: #000;
            border-color: #D4AF37;
            transform: translateY(-50%) scale(1.1);
          }

          .nav-btn-floating.prev { left: 3rem; }
          .nav-btn-floating.next { right: 3rem; }

          .lightbox-nav-mobile {
            display: none;
          }
        }

        .lightbox-nav-mobile {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .nav-btn {
          background: rgba(212, 175, 55, 0.1);
          border: 1px solid rgba(212, 175, 55, 0.3);
          color: #D4AF37;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .nav-btn:hover:not(:disabled) {
          background: #D4AF37;
          color: #000;
        }

        .nav-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        @media (max-width: 1024px) {
          .masonry-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 768px) {
          .masonry-grid { grid-template-columns: repeat(2, 1fr); }
          .hero-title { font-size: 4rem; }
        }

        @media (max-width: 480px) {
          .masonry-grid { grid-template-columns: 1fr; grid-auto-rows: 300px; }
          .grid-item.wide, .grid-item.big { grid-column: span 1; }
        }
      `}</style>

      {/* Hero */}
      <section className="gallery-hero">
        {getHeroImg() && (
          <motion.div
            key={`bg-${filter}`}
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${getHeroImg()})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              zIndex: 0
            }}
          />
        )}
        <div className="hero-mesh" />
        <motion.div
          key={`content-${filter}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="hero-content"
        >
          <span className="hero-eyebrow">{currentHero.eyebrow}</span>
          <h1 className="hero-title">
            {currentHero.title.includes('&') ? (
              <>
                {currentHero.title.split('&')[0]} <span>&</span> {currentHero.title.split('&')[1]}
              </>
            ) : (
              currentHero.title === "Our Visual Poetry" ? (
                <>Our <span>Visual Poetry</span></>
              ) : (
                currentHero.title
              )
            )}
          </h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{ delay: 0.6, duration: 1 }}
            style={{ height: '1px', background: 'var(--gold-gradient, #D4AF37)', margin: '0 auto 2rem' }}
          />
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.15rem', letterSpacing: '0.05em', fontFamily: 'var(--font-body)' }}>
            {currentHero.subtitle}
          </p>
        </motion.div>
      </section>

      {/* Filter Nav */}
      <nav className={`filter-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="filter-container">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => {
                setFilter(cat);
                setSearchParams({ category: cat });
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </nav>

      {/* Grid Container */}
      <section className="gallery-container">
        <motion.div
          layout
          className="masonry-grid"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((img, idx) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`grid-item ${img.span || ''}`}
                onClick={() => setLightbox(img)}
              >
                <img src={img.url} alt={img.title} className="item-image" loading="lazy" />
                <div className="item-border-inner" />
                <div className="item-overlay">
                  <span className="item-type">{img.type}</span>
                  <h3 className="item-title">{img.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox"
            onClick={() => setLightbox(null)}
          >
            {/* Desktop Floating Arrows */}
            <div className="lightbox-nav-desktop">
              <button
                className="nav-btn-floating prev"
                disabled={lbIdx === 0}
                onClick={(e) => { e.stopPropagation(); setLightbox(filtered[lbIdx - 1]); }}
              >
                ←
              </button>
              <button
                className="nav-btn-floating next"
                disabled={lbIdx === filtered.length - 1}
                onClick={(e) => { e.stopPropagation(); setLightbox(filtered[lbIdx + 1]); }}
              >
                →
              </button>
            </div>

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="lightbox-content"
              onClick={e => e.stopPropagation()}
            >
              <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
              <img src={lightbox.url} alt={lightbox.title} className="lightbox-img" />

              <div className="lightbox-footer">
                <div className="lightbox-info">
                  <span style={{ color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.8rem' }}>
                    {lightbox.type}
                  </span>
                  <h3>{lightbox.title}</h3>
                </div>

                <div className="lightbox-nav-mobile">
                  <button
                    className="nav-btn"
                    disabled={lbIdx === 0}
                    onClick={() => setLightbox(filtered[lbIdx - 1])}
                  >
                    ←
                  </button>
                  <span style={{ fontFamily: 'Jost', fontSize: '0.9rem', color: 'rgba(255,255,255,0.4)', minWidth: '45px', textAlign: 'center' }}>
                    {lbIdx + 1} / {filtered.length}
                  </span>
                  <button
                    className="nav-btn"
                    disabled={lbIdx === filtered.length - 1}
                    onClick={() => setLightbox(filtered[lbIdx + 1])}
                  >
                    →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
