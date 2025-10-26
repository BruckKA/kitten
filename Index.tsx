import { useState, useEffect } from "react";
import backgroundImg from "@/assets/background.jpg";
import kittenImg from "@/assets/kitten.png";

const Index = () => {
  // Game state
  const [gameState, setGameState] = useState<"initial" | "flushed" | "spared">("initial");
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationType, setAnimationType] = useState<"flush" | "spare" | null>(null);

  // Audio elements - create refs to audio elements
  useEffect(() => {
    // Preload audio if files exist
    const flushAudio = new Audio("/flush_sound.mp3");
    const spareAudio = new Audio("/spare_sound.mp3");
    
    // Store in window object for access in event handlers
    (window as any).flushAudio = flushAudio;
    (window as any).spareAudio = spareAudio;

    return () => {
      // Cleanup
      delete (window as any).flushAudio;
      delete (window as any).spareAudio;
    };
  }, []);

  // Handle Flush Him button click
  const handleFlush = () => {
    setIsAnimating(true);
    setAnimationType("flush");
    
    // Play flush sound if available
    try {
      (window as any).flushAudio?.play().catch(() => {
        console.log("Flush sound not available");
      });
    } catch (e) {
      console.log("Audio not available");
    }

    // Wait for animation to complete (2 seconds)
    setTimeout(() => {
      setGameState("flushed");
      setIsAnimating(false);
      setAnimationType(null);
    }, 2000);
  };

  // Handle Spare Him button click
  const handleSpare = () => {
    setIsAnimating(true);
    setAnimationType("spare");
    
    // Play spare sound if available
    try {
      (window as any).spareAudio?.play().catch(() => {
        console.log("Spare sound not available");
      });
    } catch (e) {
      console.log("Audio not available");
    }

    // Wait for animation to complete (2 seconds)
    setTimeout(() => {
      setGameState("spared");
      setIsAnimating(false);
      setAnimationType(null);
    }, 2000);
  };

  // Handle Play Again button click
  const handlePlayAgain = () => {
    setGameState("initial");
    setAnimationType(null);
  };

  return (
    <>
      {/* Embedded CSS styles for animations and game styling */}
      <style>{`
        /* Flush animation - spin, shrink, and move down */
        @keyframes flush {
          0% {
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
            opacity: 1;
          }
          50% {
            transform: translate(-50%, -30%) scale(0.8) rotate(180deg);
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, 20%) scale(0.3) rotate(360deg);
            opacity: 0;
          }
        }

        /* Spare animation - glow and bounce */
        @keyframes spare {
          0% {
            transform: translate(-50%, -50%) scale(1);
            filter: drop-shadow(0 0 0px rgba(255, 215, 0, 0));
          }
          25% {
            transform: translate(-50%, -60%) scale(1.1);
            filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.8));
          }
          50% {
            transform: translate(-50%, -50%) scale(1.05);
            filter: drop-shadow(0 0 30px rgba(255, 215, 0, 1));
          }
          75% {
            transform: translate(-50%, -60%) scale(1.1);
            filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.8));
          }
          100% {
            transform: translate(-50%, -50%) scale(1);
            filter: drop-shadow(0 0 40px rgba(255, 215, 0, 0.9));
          }
        }

        /* Apply animations based on state */
        .kitten-flush {
          animation: flush 2s ease-in-out forwards;
        }

        .kitten-spare {
          animation: spare 2s ease-in-out forwards;
        }

        /* Circular button styling */
        .circle-button {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 4px solid hsl(var(--foreground));
          box-shadow: 0 8px 0 rgba(0, 0, 0, 0.4), inset 0 2px 0 rgba(255, 255, 255, 0.1);
        }

        .circle-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 0 rgba(0, 0, 0, 0.4), inset 0 2px 0 rgba(255, 255, 255, 0.1);
        }

        .circle-button:active {
          transform: translateY(2px);
          box-shadow: 0 4px 0 rgba(0, 0, 0, 0.4), inset 0 2px 0 rgba(255, 255, 255, 0.1);
        }

        .flush-button {
          background: hsl(var(--retro-blue));
        }

        .spare-button {
          background: hsl(var(--destructive));
        }

        /* Result message fade in */
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pixelPulse {
          0%, 100% {
            text-shadow: 2px 2px 0 hsl(var(--primary)), 4px 4px 0 rgba(0,0,0,0.5);
          }
          50% {
            text-shadow: 2px 2px 0 hsl(var(--accent)), 4px 4px 0 rgba(0,0,0,0.5);
          }
        }

        .result-message {
          animation: fadeIn 0.5s ease-out;
        }

        .retro-title {
          animation: pixelPulse 2s ease-in-out infinite;
        }
      `}</style>

      {/* Game container */}
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
        {/* Retro title with creator credit */}
        <div className="mb-6 text-center">
          <h1 className="font-retro text-2xl md:text-4xl text-foreground retro-title mb-2">
            FLUSH OR SPARE
          </h1>
          <p className="font-retro text-xs md:text-sm text-muted-foreground">
            by BRUCK
          </p>
        </div>

        <div className="relative w-full max-w-4xl aspect-video border-8 border-border rounded-lg shadow-2xl"
             style={{ boxShadow: '0 0 0 4px hsl(var(--background)), 0 0 20px rgba(0,0,0,0.5)' }}>
          {/* Background image - toilet */}
          <img
            src={backgroundImg}
            alt="Toilet background"
            className="absolute inset-0 w-full h-full object-cover rounded-lg shadow-2xl"
          />

          {/* Kitten image - positioned in the toilet bowl */}
          <img
            src={kittenImg}
            alt="Kitten"
            className={`absolute top-1/2 left-1/2 w-32 h-32 md:w-40 md:h-40 object-contain z-10 ${
              isAnimating && animationType === "flush" ? "kitten-flush" : ""
            } ${
              isAnimating && animationType === "spare" ? "kitten-spare" : ""
            }`}
            style={{
              transform: "translate(-50%, -50%)",
              ...(gameState === "flushed" && { opacity: 0 }),
            }}
          />

          {/* Initial state buttons - Circular buttons like the meme */}
          {gameState === "initial" && !isAnimating && (
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-8 z-20">
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={handleFlush}
                  className="circle-button flush-button"
                  aria-label="Flush Him"
                >
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 12L36 36M36 12L12 36" stroke="hsl(var(--foreground))" strokeWidth="6" strokeLinecap="round"/>
                  </svg>
                </button>
                <span className="font-retro text-sm md:text-base font-bold text-white" 
                      style={{ textShadow: '2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000' }}>
                  flush him
                </span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={handleSpare}
                  className="circle-button spare-button"
                  aria-label="Spare Him"
                >
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="24" cy="24" r="16" stroke="hsl(var(--foreground))" strokeWidth="6" fill="none"/>
                  </svg>
                </button>
                <span className="font-retro text-sm md:text-base font-bold text-white"
                      style={{ textShadow: '2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000' }}>
                  spare him
                </span>
              </div>
            </div>
          )}

          {/* Result message and Play Again button */}
          {gameState !== "initial" && !isAnimating && (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-background/80">
              <div className="result-message text-center mb-8 bg-card border-4 border-border p-8 rounded-lg"
                   style={{ boxShadow: '8px 8px 0 rgba(0,0,0,0.3)' }}>
                {gameState === "flushed" && (
                  <h2 className="font-retro text-2xl md:text-4xl text-destructive mb-2"
                      style={{ textShadow: '3px 3px 0 rgba(0,0,0,0.5)' }}>
                    YOU MONSTER.
                  </h2>
                )}
                {gameState === "spared" && (
                  <h2 className="font-retro text-2xl md:text-4xl mb-2"
                      style={{ 
                        color: 'hsl(var(--retro-yellow))',
                        textShadow: '3px 3px 0 rgba(0,0,0,0.5)' 
                      }}>
                    YOU SAVED HIM!
                  </h2>
                )}
              </div>
              <button
                onClick={handlePlayAgain}
                className="font-retro px-8 py-4 bg-primary text-primary-foreground text-sm md:text-lg rounded border-4 border-foreground transition-all hover:translate-y-[-4px] active:translate-y-[2px]"
                style={{ boxShadow: '0 8px 0 rgba(0,0,0,0.4)' }}
              >
                PLAY AGAIN
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Index;
