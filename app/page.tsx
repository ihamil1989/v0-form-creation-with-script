"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Phone } from "lucide-react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    sms_consent: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Get the hidden attribution field value
    const form = e.currentTarget
    const attributionField = form.querySelector('[name*="invoca_attribution_id"]') as HTMLInputElement
    const attributionId = attributionField?.value || ""

    // Here you would typically send the data to your backend
    console.log("Form submitted:", {
      ...formData,
      invoca_attribution_id: attributionId,
    })

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <h2 className="text-2xl font-semibold text-foreground mb-2">Thank You!</h2>
            <p className="text-muted-foreground">We&apos;ve received your information and will be in touch soon.</p>
          </CardContent>
        </Card>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Contact Us</CardTitle>
          <a
            href="tel:816-651-4477"
            className="inline-flex items-center justify-center gap-2 text-primary hover:underline mt-2"
          >
            <Phone className="h-4 w-4" />
            <span className="text-lg font-medium">816-651-4477</span>
          </a>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Hidden Invoca Attribution Field */}
            <input
              type="hidden"
              name="invoca_attribution_id"
              id="invoca_attribution_id"
              className="invoca_attribution_id"
              data-invoca_attribution_id=""
            />

            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="(555) 123-4567"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="flex items-start space-x-3">
              <Checkbox
                id="sms_consent"
                checked={formData.sms_consent}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, sms_consent: checked === true }))
                }
              />
              <Label htmlFor="sms_consent" className="text-sm leading-relaxed cursor-pointer">
                I consent to receive SMS text messages
              </Label>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
