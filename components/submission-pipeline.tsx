import { Card } from "@/components/ui/card"
import { Check, X, Loader2 } from "lucide-react"

interface SubmissionPipelineProps {
  currentStep: string
  errorStep?: string
  status: string
}

const steps = [
  { id: "received", label: "Recibido" },
  { id: "compiling", label: "Compilando" },
  { id: "testing", label: "Ejecutando tests" },
  { id: "completed", label: "Veredicto final" },
]

export function SubmissionPipeline({ currentStep, errorStep, status }: SubmissionPipelineProps) {
  const getStepStatus = (stepId: string) => {
    const stepIndex = steps.findIndex((s) => s.id === stepId)
    const currentIndex = steps.findIndex((s) => s.id === currentStep)

    if (errorStep === stepId) return "error"
    if (stepIndex < currentIndex) return "completed"
    if (stepIndex === currentIndex) {
      if (status === "evaluating" || status === "queued") return "active"
      return "completed"
    }
    return "pending"
  }

  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold text-foreground mb-6">Progreso de evaluación</h2>
      <div className="relative">
        {/* Línea de fondo */}
        <div className="absolute top-6 left-6 right-6 h-0.5 bg-border" />

        <div className="relative grid grid-cols-4 gap-4">
          {steps.map((step, index) => {
            const stepStatus = getStepStatus(step.id)
            return (
              <div key={step.id} className="flex flex-col items-center">
                {/* Icono del paso */}
                <div
                  className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 ${
                    stepStatus === "completed"
                      ? "border-success bg-success text-success-foreground"
                      : stepStatus === "error"
                        ? "border-destructive bg-destructive text-destructive-foreground"
                        : stepStatus === "active"
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground"
                  }`}
                >
                  {stepStatus === "completed" && <Check className="h-6 w-6" />}
                  {stepStatus === "error" && <X className="h-6 w-6" />}
                  {stepStatus === "active" && <Loader2 className="h-6 w-6 animate-spin" />}
                  {stepStatus === "pending" && <span className="text-sm font-semibold">{index + 1}</span>}
                </div>

                {/* Label del paso */}
                <div className="mt-3 text-center">
                  <p
                    className={`text-sm font-medium ${
                      stepStatus === "completed"
                        ? "text-success"
                        : stepStatus === "error"
                          ? "text-destructive"
                          : stepStatus === "active"
                            ? "text-primary"
                            : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </p>
                  {stepStatus === "active" && <p className="text-xs text-muted-foreground mt-1">En progreso...</p>}
                  {stepStatus === "error" && <p className="text-xs text-destructive mt-1">Error detectado</p>}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}
