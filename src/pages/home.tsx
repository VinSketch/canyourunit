import { useState } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@convex/api"
import { toast } from "sonner"
import { 
  Gamepad2, 
  Cpu, 
  Monitor, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  ExternalLink,
  Search,
  Database,
  ArrowRight,
  Info
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { 
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

interface UserSpecs {
  ram: number
  cpu: string
  gpu: string
}

interface Game {
  _id: string
  title: string
  minRam: number
  recRam: number
  minCpu: string
  recCpu: string
  minGpu: string
  recGpu: string
}

export function HomePage() {
  const [search, setSearch] = useState("")
  const [open, setOpen] = useState(false)
  const [selectedGame, setSelectedGame] = useState<Game | null>(null)
  const [userSpecs, setUserSpecs] = useState<UserSpecs>({
    ram: 16,
    cpu: "",
    gpu: "",
  })
  const [showResults, setShowResults] = useState(false)

  const games = useQuery(api.games.search, { query: search })
  const seedGames = useMutation(api.games.seed)

  const handleSeed = async () => {
    try {
      const result = await seedGames()
      toast.success(`Seeded ${result.inserted} games!`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to seed games")
    }
  }

  const handleCheck = () => {
    if (!selectedGame) {
      toast.error("Please select a game first")
      return
    }
    setShowResults(true)
  }

  const getRamStatus = () => {
    if (!selectedGame) return null
    if (userSpecs.ram < selectedGame.minRam) return "fail"
    if (userSpecs.ram < selectedGame.recRam) return "warning"
    return "success"
  }

  const ramStatus = getRamStatus()

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30">
      <div className="max-w-5xl mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <header className="mb-12 text-center space-y-4">
          <div className="inline-flex items-center justify-center p-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 mb-4">
            <Gamepad2 className="w-6 h-6 text-emerald-500 mr-2" />
            <span className="text-emerald-500 font-bold tracking-tight uppercase text-sm">Spec Checker Pro</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            Can You <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Run It?</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Compare your PC specs against the latest gaming titles and find the perfect upgrades.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Database className="w-5 h-5 mr-2 text-emerald-500" />
                  Select Game & Enter Specs
                </CardTitle>
                <CardDescription className="text-zinc-400">
                  Choose a game from the database and enter your current hardware details.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Game Selection */}
                <div className="space-y-2">
                  <Label htmlFor="game" className="text-zinc-300">Target Game</Label>
                  <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-full justify-between bg-zinc-950 border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:text-white"
                      >
                        {selectedGame
                          ? selectedGame.title
                          : "Search games..."}
                        <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 bg-zinc-900 border-zinc-800">
                      <Command className="bg-transparent">
                        <CommandInput 
                          placeholder="Type game title..." 
                          className="text-white"
                          onValueChange={setSearch}
                        />
                        <CommandList>
                          <CommandEmpty className="py-6 text-center">
                            <p className="text-zinc-500 text-sm mb-4">No games found.</p>
                            <Button 
                              variant="secondary" 
                              size="sm" 
                              onClick={handleSeed}
                              className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
                            >
                              Seed Database
                            </Button>
                          </CommandEmpty>
                          <CommandGroup>
                            {games?.map((game) => (
                              <CommandItem
                                key={game._id}
                                value={game.title}
                                onSelect={() => {
                                  setSelectedGame(game as Game)
                                  setOpen(false)
                                  setShowResults(false)
                                }}
                                className="text-zinc-300 aria-selected:bg-emerald-500 aria-selected:text-white"
                              >
                                {game.title}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Specs Input */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="ram" className="text-zinc-300 flex items-center">
                      RAM (GB)
                    </Label>
                    <Input
                      id="ram"
                      type="number"
                      value={userSpecs.ram}
                      onChange={(e) => setUserSpecs({ ...userSpecs, ram: Number(e.target.value) })}
                      className="bg-zinc-950 border-zinc-800 text-white focus:ring-emerald-500"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="cpu" className="text-zinc-300">CPU</Label>
                    <Input
                      id="cpu"
                      placeholder="e.g. Intel Core i5-12400F"
                      value={userSpecs.cpu}
                      onChange={(e) => setUserSpecs({ ...userSpecs, cpu: e.target.value })}
                      className="bg-zinc-950 border-zinc-800 text-white focus:ring-emerald-500"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-3">
                    <Label htmlFor="gpu" className="text-zinc-300">GPU</Label>
                    <Input
                      id="gpu"
                      placeholder="e.g. NVIDIA GeForce RTX 3060"
                      value={userSpecs.gpu}
                      onChange={(e) => setUserSpecs({ ...userSpecs, gpu: e.target.value })}
                      className="bg-zinc-950 border-zinc-800 text-white focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-6 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                  onClick={handleCheck}
                >
                  Check My Specs
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </CardFooter>
            </Card>

            {/* Results Section */}
            {showResults && selectedGame && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-2xl font-bold text-white flex items-center">
                  Analysis for {selectedGame.title}
                </h3>
                
                {/* RAM Comparison */}
                <Alert className={cn(
                  "border-2",
                  ramStatus === "success" && "bg-emerald-500/10 border-emerald-500/50 text-emerald-400",
                  ramStatus === "warning" && "bg-yellow-500/10 border-yellow-500/50 text-yellow-400",
                  ramStatus === "fail" && "bg-red-500/10 border-red-500/50 text-red-400"
                )}>
                  <div className="flex items-center">
                    {ramStatus === "success" && <CheckCircle2 className="w-5 h-5 mr-3" />}
                    {ramStatus === "warning" && <AlertTriangle className="w-5 h-5 mr-3" />}
                    {ramStatus === "fail" && <XCircle className="w-5 h-5 mr-3" />}
                    <div>
                      <AlertTitle className="font-bold">
                        RAM Status: {ramStatus === "success" ? "Perfect!" : ramStatus === "warning" ? "Minimum Met" : "Insufficient"}
                      </AlertTitle>
                      <AlertDescription className="opacity-90">
                        {ramStatus === "success" && `Your ${userSpecs.ram}GB RAM exceeds the recommended ${selectedGame.recRam}GB.`}
                        {ramStatus === "warning" && `Your ${userSpecs.ram}GB RAM meets the minimum ${selectedGame.minRam}GB, but ${selectedGame.recRam}GB is recommended for best performance.`}
                        {ramStatus === "fail" && `Your ${userSpecs.ram}GB RAM is below the minimum required ${selectedGame.minRam}GB.`}
                      </AlertDescription>
                    </div>
                  </div>
                </Alert>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* CPU Side-by-Side */}
                  <Card className="bg-zinc-900 border-zinc-800">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-zinc-400 flex items-center uppercase tracking-wider">
                        <Cpu className="w-4 h-4 mr-2" /> Processor (CPU)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-xs text-zinc-500 mb-1 uppercase font-bold">Recommended</p>
                        <p className="text-white font-medium">{selectedGame.recCpu}</p>
                      </div>
                      <div className="pt-4 border-t border-zinc-800">
                        <p className="text-xs text-zinc-500 mb-1 uppercase font-bold">Yours</p>
                        <p className="text-emerald-400 font-medium">{userSpecs.cpu || "Not specified"}</p>
                      </div>
                      <p className="text-[10px] text-zinc-500 italic mt-2">Is this enough? Compare clock speeds and core counts for a better idea.</p>
                    </CardContent>
                  </Card>

                  {/* GPU Side-by-Side */}
                  <Card className="bg-zinc-900 border-zinc-800">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-zinc-400 flex items-center uppercase tracking-wider">
                        <Monitor className="w-4 h-4 mr-2" /> Graphics (GPU)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-xs text-zinc-500 mb-1 uppercase font-bold">Recommended</p>
                        <p className="text-white font-medium">{selectedGame.recGpu}</p>
                      </div>
                      <div className="pt-4 border-t border-zinc-800">
                        <p className="text-xs text-zinc-500 mb-1 uppercase font-bold">Yours</p>
                        <p className="text-emerald-400 font-medium">{userSpecs.gpu || "Not specified"}</p>
                      </div>
                      <p className="text-[10px] text-zinc-500 italic mt-2">Check VRAM and architecture benchmarks for performance parity.</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>

          {/* Affiliate Recommendations */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center">
              Recommended Upgrades
              <Badge variant="outline" className="ml-2 border-emerald-500/50 text-emerald-500 text-[10px] py-0">SPONSORED</Badge>
            </h3>
            
            <div className="space-y-4">
              {[
                {
                  name: "Corsair Vengeance LPX 32GB RAM",
                  price: "$79.99",
                  type: "Memory",
                  icon: <Database className="w-4 h-4" />,
                  color: "bg-blue-500/20 text-blue-400 border-blue-500/30"
                },
                {
                  name: "AMD Ryzen 7 5800X3D",
                  price: "$329.00",
                  type: "Processor",
                  icon: <Cpu className="w-4 h-4" />,
                  color: "bg-orange-500/20 text-orange-400 border-orange-500/30"
                },
                {
                  name: "NVIDIA RTX 4070 Founders Edition",
                  price: "$599.99",
                  type: "Graphics",
                  icon: <Monitor className="w-4 h-4" />,
                  color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                }
              ].map((product, i) => (
                <Card key={i} className="bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-colors group cursor-pointer overflow-hidden">
                  <a href="#" className="block p-4">
                    <div className="flex justify-between items-start mb-2">
                      <Badge className={cn("text-[10px] font-bold uppercase", product.color)}>
                        {product.type}
                      </Badge>
                      <span className="text-white font-bold">{product.price}</span>
                    </div>
                    <h4 className="text-zinc-200 font-semibold group-hover:text-emerald-400 transition-colors mb-4 line-clamp-2">
                      {product.name}
                    </h4>
                    <div className="flex items-center text-xs text-zinc-500 font-medium">
                      View on Amazon <ExternalLink className="w-3 h-3 ml-1" />
                    </div>
                  </a>
                </Card>
              ))}
            </div>

            <div className="p-4 rounded-lg bg-zinc-900/30 border border-zinc-800/50">
              <div className="flex items-start">
                <Info className="w-4 h-4 text-zinc-500 mr-2 mt-0.5" />
                <p className="text-[10px] text-zinc-500 leading-relaxed">
                  As an Amazon Associate I earn from qualifying purchases. Prices and availability are subject to change.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-zinc-900 text-center">
          <p className="text-zinc-600 text-sm">
            &copy; 2026 Spec Checker Pro. All gaming data provided by community benchmarks.
          </p>
        </footer>
      </div>
    </div>
  )
}
