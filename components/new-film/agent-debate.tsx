"use client"

import { User, Camera, Scissors, Palette } from "lucide-react"

const agents = {
  director: { name: "Director", icon: User, color: "#FF6B6B" },
  cinematographer: { name: "Cinematographer", icon: Camera, color: "#45B7D1" },
  editor: { name: "Editor", icon: Scissors, color: "#4ECDC4" },
  productionDesigner: { name: "Production Designer", icon: Palette, color: "#F7DC6F" },
}

const sceneDebates = [
  // Scene 1 - Rainy City Introduction
  [
    { agent: "director", message: "This opening should use a wide shot to establish the rainy city environment. We need to immerse the audience immediately in the atmosphere." },
    { agent: "cinematographer", message: "A 35mm focal length will preserve perspective while keeping the scene immersive. I suggest f/2 aperture to get those beautiful bokeh lights from the city." },
    { agent: "productionDesigner", message: "The street should feel wet with neon reflections and light fog in the background. Contemporary era with a slightly worn, lived-in feel." },
    { agent: "editor", message: "The camera movement should be slow and steady to build tension. A gentle dolly forward will draw viewers in." },
    { agent: "director", message: "Agreed. Eye level angle to keep it grounded and relatable. Standard headroom to maintain the cinematic frame." },
    { agent: "cinematographer", message: "Side 45-degree key light will create dramatic shadows. Soft lighting quality for that moody noir feel." },
  ],
  // Scene 2 - Bar Interior
  [
    { agent: "director", message: "For the bar scene, we need medium shots to capture the intimacy of the conversation. Close-ups for emotional beats." },
    { agent: "productionDesigner", message: "Dim warm lighting from practicals - neon signs, table lamps. The bar should feel like a sanctuary from the rain outside." },
    { agent: "cinematographer", message: "50mm lens for the dialogue, switching to 85mm for close-ups. Shallow depth of field to isolate our characters." },
    { agent: "editor", message: "Standard pacing here, we can let the dialogue breathe. Minimal motion blur to keep it grounded." },
    { agent: "director", message: "Slight low angle on our protagonist to give them subtle authority in this space." },
  ],
  // Scene 3 - The Interrogation
  [
    { agent: "director", message: "High tension scene. We alternate between extreme close-ups and over-the-shoulder shots to build pressure." },
    { agent: "cinematographer", message: "Hard lighting from above - that classic interrogation look. Cool color temperature around 4500K." },
    { agent: "editor", message: "Quick cuts during the intense moments, then hold on reactions. Building rhythm that mirrors the psychological pressure." },
    { agent: "productionDesigner", message: "Stark, institutional environment. Concrete walls, single overhead light. Nothing to distract from the confrontation." },
    { agent: "director", message: "Dutch angle when the truth starts to crack. Subtle at first, then more pronounced." },
    { agent: "cinematographer", message: "I'll rack focus between the two characters to guide audience attention during key reveals." },
  ],
  // Scene 4 - The Revelation
  [
    { agent: "director", message: "This is our emotional climax. We start wide and slowly push in as the revelation unfolds." },
    { agent: "editor", message: "Long takes here. Let the performance carry us. We earned this moment - don't cut away." },
    { agent: "cinematographer", message: "Golden hour lighting if exterior, or warm practicals if interior. This should feel like dawn breaking." },
    { agent: "productionDesigner", message: "The environment should reflect the emotional shift. Windows, natural light, a sense of opening up." },
    { agent: "director", message: "Eye level, standard headroom. We're with our character now, not observing them." },
    { agent: "cinematographer", message: "35mm to keep context, f/2.8 to maintain some environmental awareness. This truth exists in a world." },
  ],
]

interface AgentDebateProps {
  sceneIndex: number
  isRegenerating: boolean
}

export function AgentDebate({ sceneIndex, isRegenerating }: AgentDebateProps) {
  const debate = sceneDebates[sceneIndex] || sceneDebates[0]

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <h3 className="text-sm font-medium text-muted-foreground mb-6 uppercase tracking-wider">
        Crew Discussion
      </h3>
      
      <div className={`space-y-4 transition-opacity duration-300 ${isRegenerating ? 'opacity-30' : 'opacity-100'}`}>
        {debate.map((message, index) => {
          const agent = agents[message.agent as keyof typeof agents]
          const Icon = agent.icon
          
          return (
            <div 
              key={index}
              className="flex gap-4 p-4 rounded-lg bg-secondary/30 border border-border/50 hover:border-border transition-colors"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${agent.color}20` }}
              >
                <Icon className="h-5 w-5" style={{ color: agent.color }} />
              </div>
              <div className="flex-1">
                <p 
                  className="text-sm font-medium mb-1"
                  style={{ color: agent.color }}
                >
                  {agent.name}
                </p>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {message.message}
                </p>
              </div>
            </div>
          )
        })}
      </div>
      
      {isRegenerating && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-primary font-medium">Regenerating discussion...</div>
        </div>
      )}
    </div>
  )
}
