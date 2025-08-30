"use client"

import { useState } from "react"
import Image from "next/image"

const apps = [
  {
    id: "capcut",
    name: "CapCut Pro",
    image: "https://i.postimg.cc/4NBMZ7Ln/image.png",
    rating: 4.8,
    downloads: "2.5M+",
    description:
      "Professional video editing with advanced effects, transitions, and AI-powered tools for content creators.",
    size: "156MB",
    features: [
      "Multi-layer timeline editing",
      "AI-powered auto-captions",
      "Advanced color grading",
      "Premium effects library",
      "4K video export",
      "No watermark",
    ],
    detailDescription:
      "CapCut Pro is the ultimate video editing solution for content creators, offering professional-grade tools in an intuitive interface. Create stunning videos with advanced editing capabilities, AI-powered features, and seamless social media integration.",
    downloadUrl: "https://installchecker.com/cl/i/7dg1d5",
  },
  {
    id: "lightroom",
    name: "Lightroom Pro",
    image: "https://i.postimg.cc/pLBV8gKg/images-2.png",
    rating: 4.9,
    downloads: "1.8M+",
    description:
      "Transform photos with professional color grading, presets, and advanced editing tools for photographers.",
    size: "89MB",
    features: [
      "RAW photo editing",
      "Premium presets collection",
      "Advanced color correction",
      "Cloud storage sync",
      "Batch processing",
      "Professional export options",
    ],
    detailDescription:
      "Adobe Lightroom Pro unlocks the full potential of your photography with professional editing tools, advanced presets, and cloud synchronization. Perfect for photographers who demand the highest quality results.",
    downloadUrl: "https://installchecker.com/cl/i/lk2gld",
  },
  {
    id: "kinemaster",
    name: "KineMaster Pro",
    image: "https://i.postimg.cc/2SNt7hvw/unnamed.png",
    rating: 4.7,
    downloads: "3.2M+",
    description: "Multi-layer video editing with precise cutting tools and professional effects for mobile creators.",
    size: "124MB",
    features: [
      "Multi-layer video editing",
      "Precise cutting tools",
      "Chroma key compositing",
      "Speed control",
      "Audio mixing",
      "No watermark",
    ],
    detailDescription:
      "KineMaster Pro brings desktop-level video editing to your mobile device. With multi-layer support, precise editing tools, and professional effects, create cinema-quality videos anywhere, anytime.",
    downloadUrl: "https://installchecker.com/cl/i/j6kg5o",
  },
  {
    id: "vn",
    name: "VN Editor Pro",
    image: "https://i.postimg.cc/28hSjqyj/images-3.png",
    rating: 4.6,
    downloads: "1.5M+",
    description: "Intuitive video editor combining ease of use with powerful features for smooth editing experience.",
    size: "98MB",
    features: [
      "Intuitive timeline editing",
      "Smooth performance",
      "Rich transition effects",
      "Music library",
      "Text animations",
      "HD export quality",
    ],
    detailDescription:
      "VN Editor Pro combines simplicity with power, offering an intuitive interface packed with professional features. Perfect for beginners and pros alike who want efficient video editing without complexity.",
    downloadUrl: "https://installchecker.com/cl/i/x6edj1",
  },
  {
    id: "magic",
    name: "Magic Eraser Pro",
    image: "https://i.postimg.cc/BZ8vy7GK/magic-eraser-android.jpg",
    rating: 4.5,
    downloads: "950K+",
    description: "AI-powered object removal tool that seamlessly erases unwanted elements from photos.",
    size: "45MB",
    features: [
      "AI-powered object removal",
      "Smart background filling",
      "Precision selection tools",
      "Batch processing",
      "High-resolution support",
      "One-tap removal",
    ],
    detailDescription:
      "Magic Eraser Pro uses cutting-edge AI technology to remove unwanted objects from photos with incredible precision. Transform your images by seamlessly erasing distractions while maintaining natural-looking results.",
    downloadUrl: "https://installchecker.com/cl/i/99oxdr",
  },
  {
    id: "alight",
    name: "Alight Motion Pro",
    image: "https://i.postimg.cc/MZhG80Wr/images-4.png",
    rating: 4.8,
    downloads: "1.2M+",
    description:
      "Professional motion graphics and visual effects editor with layer-based editing and keyframe animation.",
    size: "187MB",
    features: [
      "Layer-based editing",
      "Keyframe animation",
      "Visual effects library",
      "Motion graphics tools",
      "Vector graphics support",
      "No watermark",
    ],
    detailDescription:
      "Alight Motion Pro is the premier mobile app for motion graphics and visual effects. Create stunning animations, professional visual effects, and motion graphics with layer-based editing and advanced keyframe animation tools.",
    downloadUrl: "https://installchecker.com/cl/i/lk2g56",
  },
]

const games = [
  {
    id: "pubg",
    name: "PUBG Mobile",
    image: "https://i.postimg.cc/9fNzQxYL/pubg-mobile.jpg",
    rating: 4.3,
    downloads: "100M+",
    description: "Battle royale game with realistic graphics and intense multiplayer combat on mobile devices.",
    size: "2.1GB",
    features: [
      "100-player battle royale",
      "Multiple game modes",
      "Realistic graphics",
      "Voice chat support",
      "Regular updates",
      "Cross-platform play",
    ],
    detailDescription:
      "PUBG Mobile brings the ultimate battle royale experience to your mobile device. Drop into massive maps, loot weapons, and fight to be the last one standing in this intense multiplayer shooter.",
    downloadUrl: "https://installchecker.com/cl/i/pubg01",
  },
  {
    id: "codm",
    name: "Call of Duty Mobile",
    image: "https://i.postimg.cc/L8QvBxYL/cod-mobile.jpg",
    rating: 4.5,
    downloads: "500M+",
    description: "Fast-paced FPS action with iconic maps, weapons, and characters from the Call of Duty franchise.",
    size: "1.8GB",
    features: [
      "Multiplayer battles",
      "Battle royale mode",
      "Iconic COD maps",
      "Weapon customization",
      "Ranked matches",
      "Seasonal events",
    ],
    detailDescription:
      "Call of Duty Mobile delivers console-quality FPS action on mobile. Experience iconic multiplayer maps, battle royale, and intense combat with friends worldwide.",
    downloadUrl: "https://installchecker.com/cl/i/codm02",
  },
  {
    id: "minecraft",
    name: "Minecraft",
    image: "https://i.postimg.cc/9XvBxYL8/minecraft.jpg",
    rating: 4.6,
    downloads: "50M+",
    description:
      "Creative sandbox game where you can build, explore, and survive in infinite procedurally generated worlds.",
    size: "150MB",
    features: [
      "Infinite world generation",
      "Creative and survival modes",
      "Multiplayer support",
      "Redstone engineering",
      "Mod support",
      "Regular content updates",
    ],
    detailDescription:
      "Minecraft lets your imagination run wild in a world where you can build anything you can dream of. Mine resources, craft tools, and create amazing structures in this beloved sandbox game.",
    downloadUrl: "https://installchecker.com/cl/i/mc03",
  },
  {
    id: "genshin",
    name: "Genshin Impact",
    image: "https://i.postimg.cc/8CvBxYL9/genshin.jpg",
    rating: 4.4,
    downloads: "100M+",
    description: "Open-world action RPG with stunning visuals, elemental combat, and an immersive fantasy world.",
    size: "3.2GB",
    features: [
      "Open-world exploration",
      "Elemental combat system",
      "Gacha character collection",
      "Co-op multiplayer",
      "Regular story updates",
      "Cross-platform progress",
    ],
    detailDescription:
      "Genshin Impact offers a breathtaking open-world adventure with anime-style graphics, elemental magic, and an epic storyline. Collect characters, explore Teyvat, and uncover ancient mysteries.",
    downloadUrl: "https://installchecker.com/cl/i/gi04",
  },
  {
    id: "among",
    name: "Among Us",
    image: "https://i.postimg.cc/7YvBxYL0/among-us.jpg",
    rating: 4.2,
    downloads: "100M+",
    description: "Social deduction game where crewmates work together while impostors try to sabotage the mission.",
    size: "250MB",
    features: [
      "4-15 player lobbies",
      "Voice and text chat",
      "Multiple maps",
      "Customizable rules",
      "Cross-platform play",
      "Regular updates",
    ],
    detailDescription:
      "Among Us is the ultimate social deduction game that became a global phenomenon. Work with your crew to complete tasks while identifying the impostors among you in this thrilling party game.",
    downloadUrl: "https://installchecker.com/cl/i/au05",
  },
  {
    id: "clash",
    name: "Clash Royale",
    image: "https://i.postimg.cc/1XvBxYL1/clash-royale.jpg",
    rating: 4.4,
    downloads: "100M+",
    description: "Real-time strategy game combining collectible cards with tower defense and MOBA elements.",
    size: "180MB",
    features: [
      "Real-time battles",
      "Card collection system",
      "Clan wars",
      "Tournament mode",
      "Regular balance updates",
      "Esports competitions",
    ],
    detailDescription:
      "Clash Royale brings fast-paced strategic battles to your fingertips. Collect and upgrade cards, build your ultimate deck, and battle players worldwide in this addictive real-time strategy game.",
    downloadUrl: "https://installchecker.com/cl/i/cr06",
  },
]

export default function PremiumAppsPage() {
  const [selectedApp, setSelectedApp] = useState<string | null>(null)
  const [selectedGame, setSelectedGame] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState<"home" | "apps" | "games">("home")
  const [searchQuery, setSearchQuery] = useState("")
  const [trendingIndex, setTrendingIndex] = useState(0)
  const [categoryFilter, setCategoryFilter] = useState<"all" | "apps" | "games">("all")

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

    return (
      <>
        {"★".repeat(fullStars)}
        {hasHalfStar && "☆"}
        {"☆".repeat(emptyStars)}
      </>
    )
  }

  const showAppDetail = (appId: string) => {
    setSelectedApp(appId)
    setSelectedGame(null)
    setActiveSection("apps")
    window.scrollTo(0, 0)
  }

  const showGameDetail = (gameId: string) => {
    setSelectedGame(gameId)
    setSelectedApp(null)
    setActiveSection("games")
    window.scrollTo(0, 0)
  }

  const showHomepage = () => {
    setSelectedApp(null)
    setSelectedGame(null)
    setActiveSection("home")
    window.scrollTo(0, 0)
  }

  const showAppsSection = () => {
    setSelectedApp(null)
    setSelectedGame(null)
    setActiveSection("apps")
    window.scrollTo(0, 0)
  }

  const showGamesSection = () => {
    setSelectedApp(null)
    setSelectedGame(null)
    setActiveSection("games")
    window.scrollTo(0, 0)
  }

  const selectedAppData = apps.find((app) => app.id === selectedApp)
  const selectedGameData = games.find((game) => game.id === selectedGame)

  const filteredApps = apps.filter(
    (app) =>
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredGames = games.filter(
    (game) =>
      game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredCombined = [...filteredApps, ...filteredGames]
  const hasSearchQuery = searchQuery.trim().length > 0

  const getFilteredItems = () => {
    if (hasSearchQuery) {
      return filteredCombined
    }

    switch (categoryFilter) {
      case "apps":
        return filteredApps
      case "games":
        return filteredGames
      default:
        return [...filteredApps, ...filteredGames]
    }
  }

  const nextTrending = () => {
    const allItems = [...apps, ...games]
    const maxIndex = Math.max(0, allItems.length - 3)
    setTrendingIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevTrending = () => {
    setTrendingIndex((prev) => Math.max(prev - 1, 0))
  }

  const getTrendingItems = () => {
    if (hasSearchQuery) {
      return filteredCombined.slice(0, 3)
    }
    const allItems = [...apps, ...games]
    return allItems.slice(trendingIndex, trendingIndex + 3)
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl floating"></div>
        <div
          className="absolute top-40 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl floating"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/3 w-80 h-80 bg-secondary/10 rounded-full blur-3xl floating"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="sticky top-0 z-50 glass-strong border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 neumorphic rounded-2xl flex items-center justify-center glow">
                <svg className="w-5 h-5 sm:w-7 sm:h-7 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                CutPro Online
              </h1>
            </div>

            <div className="w-full sm:flex-1 sm:max-w-2xl sm:mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search games & apps..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full glass border border-border/50 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 pl-12 sm:pl-14 text-sm sm:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 hover:glass-strong"
                />
                <div className="absolute left-4 sm:left-5 top-1/2 transform -translate-y-1/2">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-12 relative z-10">
        {activeSection === "home" && (
          <>
            <div className="mb-12 sm:mb-16">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 sm:mb-12 gap-4">
                <div>
                  <h2 className="text-2xl sm:text-4xl font-bold text-foreground mb-2 sm:mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Trending
                  </h2>
                  <p className="text-muted-foreground text-base sm:text-lg">Discover today's most popular apps</p>
                </div>
                <div className="flex gap-2 sm:gap-3">
                  <button
                    onClick={prevTrending}
                    disabled={trendingIndex === 0 || hasSearchQuery}
                    className="w-12 h-12 sm:w-14 sm:h-14 neumorphic rounded-2xl flex items-center justify-center hover:glow-hover transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
                  >
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextTrending}
                    disabled={trendingIndex >= Math.max(0, [...apps, ...games].length - 3) || hasSearchQuery}
                    className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-primary to-accent text-white rounded-2xl flex items-center justify-center hover:shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 glow"
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto pb-4">
                <div className="flex gap-4 sm:gap-6 min-w-max px-2">
                  {getTrendingItems().map((item, index) => {
                    const isApp = apps.some((app) => app.id === item.id)
                    return (
                      <div
                        key={item.id}
                        className="flex-shrink-0 w-32 sm:w-40 glass-strong rounded-2xl p-3 sm:p-4 hover:glow-hover transition-all duration-500 cursor-pointer group floating border border-border/30"
                        onClick={() => (isApp ? showAppDetail(item.id) : showGameDetail(item.id))}
                        style={{ animationDelay: `${index * 0.2}s` }}
                      >
                        <div className="text-center">
                          <div className="relative inline-block mb-3">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              width={64}
                              height={64}
                              className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl object-contain border border-border/30 shadow-md mx-auto"
                            />
                            <div className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                              <svg
                                className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-white"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                              </svg>
                            </div>
                          </div>

                          <h3 className="text-xs sm:text-sm font-bold text-foreground mb-2 truncate group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                            {item.name}
                          </h3>

                          <div className="flex items-center justify-center gap-1 mb-2">
                            <span className="text-yellow-400 text-xs">{renderStars(item.rating)}</span>
                            <span className="text-foreground text-xs font-semibold">{item.rating}</span>
                          </div>

                          <div className="text-xs text-foreground font-medium mb-3">{item.downloads}</div>

                          <button className="w-full neumorphic text-foreground py-2 rounded-xl font-bold hover:bg-gradient-to-r hover:from-primary hover:to-accent hover:text-white transition-all duration-300 text-xs">
                            Install
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="mb-12 sm:mb-16">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 sm:mb-12 gap-4">
                <div>
                  <h2 className="text-2xl sm:text-4xl font-bold text-foreground mb-2 sm:mb-3 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                    Explore Collection
                  </h2>
                  <p className="text-muted-foreground text-base sm:text-lg">
                    Browse through our premium apps and games
                  </p>
                </div>
                <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => setCategoryFilter("all")}
                    className={`flex-1 sm:flex-none px-4 sm:px-8 py-2 sm:py-3 rounded-2xl font-bold transition-all duration-300 text-sm sm:text-base ${
                      categoryFilter === "all"
                        ? "bg-gradient-to-r from-primary to-accent text-white glow"
                        : "glass border border-border/50 text-muted-foreground hover:glass-strong hover:text-foreground"
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setCategoryFilter("apps")}
                    className={`flex-1 sm:flex-none px-4 sm:px-8 py-2 sm:py-3 rounded-2xl font-bold transition-all duration-300 text-sm sm:text-base ${
                      categoryFilter === "apps"
                        ? "bg-gradient-to-r from-primary to-accent text-white glow"
                        : "glass border border-border/50 text-muted-foreground hover:glass-strong hover:text-foreground"
                    }`}
                  >
                    Apps
                  </button>
                  <button
                    onClick={() => setCategoryFilter("games")}
                    className={`flex-1 sm:flex-none px-4 sm:px-8 py-2 sm:py-3 rounded-2xl font-bold transition-all duration-300 text-sm sm:text-base ${
                      categoryFilter === "games"
                        ? "bg-gradient-to-r from-primary to-accent text-white glow"
                        : "glass border border-border/50 text-muted-foreground hover:glass-strong hover:text-foreground"
                    }`}
                  >
                    Games
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {getFilteredItems().map((item, index) => {
                  const isApp = apps.some((app) => app.id === item.id)
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 sm:gap-4 glass rounded-2xl p-4 sm:p-6 hover:glass-strong hover:glow-hover transition-all duration-300 cursor-pointer group border border-border/30"
                      onClick={() => (isApp ? showAppDetail(item.id) : showGameDetail(item.id))}
                    >
                      <div className="relative">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          width={56}
                          height={56}
                          className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-contain border border-border/50"
                        />
                        <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-foreground mb-1 truncate group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300 text-sm sm:text-base">
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-400 text-xs">{renderStars(item.rating)}</span>
                            <span className="text-foreground text-xs font-semibold">{item.rating}</span>
                          </div>
                          <span className="text-muted-foreground text-xs">•</span>
                          <span className="text-foreground text-xs">{item.downloads}</span>
                        </div>
                        <span className="glass border border-primary/30 text-primary px-2 py-1 rounded-lg text-xs font-bold">
                          ANDROID
                        </span>
                      </div>
                      <button className="neumorphic text-foreground px-4 sm:px-6 py-2 rounded-xl font-bold hover:bg-gradient-to-r hover:from-primary hover:to-accent hover:text-white transition-all duration-300 text-xs sm:text-sm">
                        Get
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {activeSection === "apps" && !selectedApp && (
          <>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 sm:mb-12 gap-4">
              <button
                onClick={showHomepage}
                className="flex items-center gap-2 sm:gap-3 glass border border-border/50 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl text-muted-foreground hover:text-foreground hover:glass-strong transition-all duration-300 text-sm sm:text-base"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Home
              </button>
              <div className="text-center">
                <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  Premium Apps
                </h1>
                <p className="text-muted-foreground text-base sm:text-lg">Professional tools for digital creators</p>
              </div>
              <div></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredApps.map((app, index) => (
                <div
                  key={app.id}
                  className="glass-strong rounded-3xl p-6 sm:p-8 hover:glow-hover transition-all duration-500 cursor-pointer group floating border border-border/30"
                  onClick={() => showAppDetail(app.id)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="relative inline-block mb-4 sm:mb-6">
                      <Image
                        src={app.image || "/placeholder.svg"}
                        alt={app.name}
                        width={96}
                        height={96}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border border-border/30 object-contain shadow-md"
                      />
                      <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center glow">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2 sm:mb-3 group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                      {app.name}
                    </h3>
                    <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400 text-sm sm:text-base">{renderStars(app.rating)}</span>
                        <span className="text-foreground font-semibold text-sm sm:text-base">{app.rating}</span>
                      </div>
                      <span className="text-muted-foreground hidden sm:inline">•</span>
                      <span className="text-foreground font-semibold text-sm sm:text-base">
                        {app.downloads} downloads
                      </span>
                      <span className="text-muted-foreground hidden sm:inline">•</span>
                      <span className="text-foreground font-semibold text-sm sm:text-base">{app.size}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-center leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                    {app.description}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {activeSection === "games" && !selectedGame && (
          <>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 sm:mb-12 gap-4">
              <button
                onClick={showHomepage}
                className="flex items-center gap-2 sm:gap-3 glass border border-border/50 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl text-muted-foreground hover:text-foreground hover:glass-strong transition-all duration-300 text-sm sm:text-base"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Home
              </button>
              <div className="text-center">
                <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-2">
                  Premium Games
                </h1>
                <p className="text-muted-foreground text-base sm:text-lg">Next-generation entertainment experiences</p>
              </div>
              <div></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredGames.map((game, index) => (
                <div
                  key={game.id}
                  className="glass-strong rounded-3xl p-6 sm:p-8 hover:glow-hover transition-all duration-500 cursor-pointer group floating border border-border/30"
                  onClick={() => showGameDetail(game.id)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="relative inline-block mb-4 sm:mb-6">
                      <Image
                        src={game.image || "/placeholder.svg"}
                        alt={game.name}
                        width={96}
                        height={96}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border border-border/30 object-contain shadow-md"
                      />
                      <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-accent to-primary rounded-full flex items-center justify-center glow">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2 sm:mb-3 group-hover:bg-gradient-to-r group-hover:from-accent group-hover:to-primary group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                      {game.name}
                    </h3>
                    <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400 text-sm sm:text-base">{renderStars(game.rating)}</span>
                        <span className="text-foreground font-semibold text-sm sm:text-base">{game.rating}</span>
                      </div>
                      <span className="text-muted-foreground hidden sm:inline">•</span>
                      <span className="text-foreground font-semibold text-sm sm:text-base">
                        {game.downloads} downloads
                      </span>
                      <span className="text-muted-foreground hidden sm:inline">•</span>
                      <span className="text-foreground font-semibold text-sm sm:text-base">{game.size}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-center leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                    {game.description}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {selectedApp && selectedAppData && (
          <div className="max-w-5xl mx-auto">
            <button
              onClick={showAppsSection}
              className="flex items-center gap-2 sm:gap-3 glass border border-border/50 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl text-muted-foreground hover:text-foreground hover:glass-strong transition-all duration-300 mb-8 sm:mb-12 text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Apps
            </button>

            <div className="glass-strong rounded-3xl p-6 sm:p-12 border border-border/30">
              <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8 mb-8 sm:mb-12">
                <div className="relative mx-auto sm:mx-0">
                  <Image
                    src={selectedAppData.image || "/placeholder.svg"}
                    alt={selectedAppData.name}
                    width={140}
                    height={140}
                    className="w-28 h-28 sm:w-35 sm:h-35 rounded-3xl border border-border/30 object-contain shadow-md"
                  />
                  <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center glow">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3 sm:mb-4">
                    {selectedAppData.name}
                  </h1>
                  <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 sm:gap-6 mb-4 sm:mb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-400 text-base sm:text-lg">
                        {renderStars(selectedAppData.rating)}
                      </span>
                      <span className="text-foreground font-bold text-base sm:text-lg">{selectedAppData.rating}</span>
                    </div>
                    <span className="text-muted-foreground hidden sm:inline">•</span>
                    <span className="text-foreground font-semibold text-sm sm:text-base">
                      {selectedAppData.downloads} downloads
                    </span>
                    <span className="text-muted-foreground hidden sm:inline">•</span>
                    <span className="text-foreground font-semibold text-sm sm:text-base">{selectedAppData.size}</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-3 mb-6 sm:mb-8">
                    <span className="glass border border-primary/30 text-primary px-3 sm:px-4 py-1 sm:py-2 rounded-xl font-bold text-sm sm:text-base">
                      ANDROID
                    </span>
                    <span className="glass border border-border/50 text-muted-foreground px-3 sm:px-4 py-1 sm:py-2 rounded-xl font-bold text-sm sm:text-base">
                      FREE
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-8 sm:mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">About this app</h2>
                <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                  {selectedAppData.detailDescription}
                </p>
              </div>

              <div className="mb-8 sm:mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Features</h2>
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  {selectedAppData.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 sm:gap-4">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-primary to-accent rounded-full glow flex-shrink-0"></div>
                      <span className="text-muted-foreground text-sm sm:text-base">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-6 sm:p-8 text-center border border-border/50">
                <a
                  href={selectedAppData.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-primary to-accent text-white px-8 sm:px-12 py-3 sm:py-4 rounded-2xl font-bold hover:shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300 glow text-sm sm:text-base"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Download Now
                </a>
                <p className="text-muted-foreground mt-4 sm:mt-6 text-sm sm:text-base">
                  <strong>Note:</strong> Complete a quick verification to unlock your download. This helps us provide
                  premium apps for free.
                </p>
              </div>
            </div>
          </div>
        )}

        {selectedGame && selectedGameData && (
          <div className="max-w-5xl mx-auto">
            <button
              onClick={showGamesSection}
              className="flex items-center gap-2 sm:gap-3 glass border border-border/50 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl text-muted-foreground hover:text-foreground hover:glass-strong transition-all duration-300 mb-8 sm:mb-12 text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Games
            </button>

            <div className="glass-strong rounded-3xl p-6 sm:p-12 border border-border/30">
              <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8 mb-8 sm:mb-12">
                <div className="relative mx-auto sm:mx-0">
                  <Image
                    src={selectedGameData.image || "/placeholder.svg"}
                    alt={selectedGameData.name}
                    width={140}
                    height={140}
                    className="w-28 h-28 sm:w-35 sm:h-35 rounded-3xl border border-border/30 object-contain shadow-md"
                  />
                  <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-accent to-primary rounded-full flex items-center justify-center glow">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-3 sm:mb-4">
                    {selectedGameData.name}
                  </h1>
                  <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 sm:gap-6 mb-4 sm:mb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-400 text-base sm:text-lg">
                        {renderStars(selectedGameData.rating)}
                      </span>
                      <span className="text-foreground font-bold text-base sm:text-lg">{selectedGameData.rating}</span>
                    </div>
                    <span className="text-muted-foreground hidden sm:inline">•</span>
                    <span className="text-foreground font-semibold text-sm sm:text-base">
                      {selectedGameData.downloads} downloads
                    </span>
                    <span className="text-muted-foreground hidden sm:inline">•</span>
                    <span className="text-foreground font-semibold text-sm sm:text-base">{selectedGameData.size}</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-3 mb-6 sm:mb-8">
                    <span className="glass border border-primary/30 text-primary px-3 sm:px-4 py-1 sm:py-2 rounded-xl font-bold text-sm sm:text-base">
                      ANDROID
                    </span>
                    <span className="glass border border-border/50 text-muted-foreground px-3 sm:px-4 py-1 sm:py-2 rounded-xl font-bold text-sm sm:text-base">
                      FREE
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-8 sm:mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">About this game</h2>
                <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                  {selectedGameData.detailDescription}
                </p>
              </div>

              <div className="mb-8 sm:mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Features</h2>
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  {selectedGameData.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 sm:gap-4">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-accent to-primary rounded-full glow flex-shrink-0"></div>
                      <span className="text-muted-foreground text-sm sm:text-base">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-6 sm:p-8 text-center border border-border/50">
                <a
                  href={selectedGameData.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-accent to-primary text-white px-8 sm:px-12 py-3 sm:py-4 rounded-2xl font-bold hover:shadow-lg hover:shadow-accent/25 hover:scale-105 transition-all duration-300 glow text-sm sm:text-base"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Download Now
                </a>
                <p className="text-muted-foreground mt-4 sm:mt-6 text-sm sm:text-base">
                  <strong>Note:</strong> Complete a quick verification to unlock your download. This helps us provide
                  premium games for free.
                </p>
              </div>
            </div>
          </div>
        )}

        <footer className="text-center mt-12 sm:mt-20 py-8 sm:py-12 glass rounded-3xl border border-border/30">
          <p className="text-muted-foreground text-base sm:text-lg">
            © 2024 CutPro Online. Premium apps and games collection.
          </p>
        </footer>
      </div>
    </div>
  )
}
