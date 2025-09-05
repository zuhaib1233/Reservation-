"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, ClockIcon, UsersIcon, CheckCircleIcon, Sparkles, Mail, User } from "lucide-react"

interface FormData {
  firstName: string
  lastName: string
  email: string
  numberOfPersons: string
  reservationDate: string
  reservationTime: string
}

interface FormErrors {
  firstName?: string
  lastName?: string
  email?: string
  numberOfPersons?: string
  reservationDate?: string
  reservationTime?: string
}

export function ReservationForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    numberOfPersons: "",
    reservationDate: "",
    reservationTime: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // First Name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required"
    }

    // Last Name validation
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required"
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    // Number of persons validation
    if (!formData.numberOfPersons) {
      newErrors.numberOfPersons = "Number of persons is required"
    }

    // Date validation
    if (!formData.reservationDate) {
      newErrors.reservationDate = "Reservation date is required"
    } else {
      const selectedDate = new Date(formData.reservationDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (selectedDate < today) {
        newErrors.reservationDate = "Please select a future date"
      }
    }

    // Time validation
    if (!formData.reservationTime) {
      newErrors.reservationTime = "Reservation time is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Here you would typically send the data to your backend
    console.log("Reservation submitted:", formData)

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      numberOfPersons: "",
      reservationDate: "",
      reservationTime: "",
    })
    setErrors({})
    setIsSubmitted(false)
  }

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0]

  if (isSubmitted) {
    return (
      <Card className="border-0 bg-gradient-to-br from-emerald-50 to-green-50 shadow-2xl shadow-green-100/50 backdrop-blur-sm">
        <CardContent className="pt-8 pb-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full mb-6 shadow-lg">
              <CheckCircleIcon className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-emerald-800 mb-3 text-balance">Reservation Confirmed!</h3>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-emerald-200/50">
              <p className="text-emerald-700 text-lg mb-4 leading-relaxed">
                Thank you, <span className="font-semibold">{formData.firstName}</span>! We've secured your table for{" "}
                <span className="font-semibold">{formData.numberOfPersons}</span>{" "}
                {Number.parseInt(formData.numberOfPersons) === 1 ? "guest" : "guests"}.
              </p>
              <div className="flex items-center justify-center gap-6 text-sm text-emerald-600">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4" />
                  <span>{new Date(formData.reservationDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ClockIcon className="h-4 w-4" />
                  <span>{formData.reservationTime}</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-emerald-600 mb-8 flex items-center justify-center gap-2">
              <Mail className="h-4 w-4" />
              Confirmation details sent to {formData.email}
            </p>
            <Button
              onClick={resetForm}
              className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              size="lg"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Make Another Reservation
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-0 bg-white/80 backdrop-blur-xl shadow-2xl shadow-blue-100/50 rounded-3xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-slate-800 via-blue-800 to-indigo-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10">
          <CardTitle className="flex items-center gap-3 text-2xl font-bold text-white">
            <div className="p-2 bg-white/25 rounded-xl backdrop-blur-sm">
              <CalendarIcon className="h-6 w-6" />
            </div>
            Reservation Details
          </CardTitle>
          <CardDescription className="text-slate-100 text-lg mt-2">
            Complete the form below to secure your dining experience
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="firstName" className="text-slate-700 font-medium flex items-center gap-2">
                <User className="h-4 w-4 text-blue-600" />
                First Name *
              </Label>
              <Input
                id="firstName"
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                className={`h-12 rounded-xl border-2 transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 ${
                  errors.firstName ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-slate-300"
                }`}
                placeholder="Enter your first name"
              />
              {errors.firstName && (
                <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                  <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                  {errors.firstName}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <Label htmlFor="lastName" className="text-slate-700 font-medium flex items-center gap-2">
                <User className="h-4 w-4 text-blue-600" />
                Last Name *
              </Label>
              <Input
                id="lastName"
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                className={`h-12 rounded-xl border-2 transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 ${
                  errors.lastName ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-slate-300"
                }`}
                placeholder="Enter your last name"
              />
              {errors.lastName && (
                <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                  <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="email" className="text-slate-700 font-medium flex items-center gap-2">
              <Mail className="h-4 w-4 text-blue-600" />
              Email Address *
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className={`h-12 rounded-xl border-2 transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 ${
                errors.email ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-slate-300"
              }`}
              placeholder="Enter your email address"
            />
            {errors.email && (
              <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                {errors.email}
              </p>
            )}
          </div>

          <div className="space-y-3">
            <Label htmlFor="numberOfPersons" className="text-slate-700 font-medium flex items-center gap-2">
              <UsersIcon className="h-4 w-4 text-blue-600" />
              Number of Guests *
            </Label>
            <Select
              value={formData.numberOfPersons}
              onValueChange={(value) => handleInputChange("numberOfPersons", value)}
            >
              <SelectTrigger
                className={`h-12 rounded-xl border-2 transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 ${
                  errors.numberOfPersons ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <UsersIcon className="h-5 w-5 text-slate-400" />
                  <SelectValue placeholder="Select number of guests" />
                </div>
              </SelectTrigger>
              <SelectContent className="rounded-xl border-2 border-slate-200">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <SelectItem key={num} value={num.toString()} className="rounded-lg">
                    {num} {num === 1 ? "Guest" : "Guests"}
                  </SelectItem>
                ))}
                <SelectItem value="10+" className="rounded-lg">
                  10+ Guests (Call for arrangements)
                </SelectItem>
              </SelectContent>
            </Select>
            {errors.numberOfPersons && (
              <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                {errors.numberOfPersons}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="reservationDate" className="text-slate-700 font-medium flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-blue-600" />
                Reservation Date *
              </Label>
              <Input
                id="reservationDate"
                type="date"
                min={today}
                value={formData.reservationDate}
                onChange={(e) => handleInputChange("reservationDate", e.target.value)}
                className={`h-12 rounded-xl border-2 transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 ${
                  errors.reservationDate ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-slate-300"
                }`}
              />
              {errors.reservationDate && (
                <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                  <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                  {errors.reservationDate}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <Label htmlFor="reservationTime" className="text-slate-700 font-medium flex items-center gap-2">
                <ClockIcon className="h-4 w-4 text-blue-600" />
                Reservation Time *
              </Label>
              <Select
                value={formData.reservationTime}
                onValueChange={(value) => handleInputChange("reservationTime", value)}
              >
                <SelectTrigger
                  className={`h-12 rounded-xl border-2 transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 ${
                    errors.reservationTime ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <ClockIcon className="h-5 w-5 text-slate-400" />
                    <SelectValue placeholder="Select preferred time" />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl border-2 border-slate-200">
                  <SelectItem value="11:00" className="rounded-lg">
                    11:00 AM
                  </SelectItem>
                  <SelectItem value="11:30" className="rounded-lg">
                    11:30 AM
                  </SelectItem>
                  <SelectItem value="12:00" className="rounded-lg">
                    12:00 PM
                  </SelectItem>
                  <SelectItem value="12:30" className="rounded-lg">
                    12:30 PM
                  </SelectItem>
                  <SelectItem value="13:00" className="rounded-lg">
                    1:00 PM
                  </SelectItem>
                  <SelectItem value="13:30" className="rounded-lg">
                    1:30 PM
                  </SelectItem>
                  <SelectItem value="14:00" className="rounded-lg">
                    2:00 PM
                  </SelectItem>
                  <SelectItem value="14:30" className="rounded-lg">
                    2:30 PM
                  </SelectItem>
                  <SelectItem value="17:00" className="rounded-lg">
                    5:00 PM
                  </SelectItem>
                  <SelectItem value="17:30" className="rounded-lg">
                    5:30 PM
                  </SelectItem>
                  <SelectItem value="18:00" className="rounded-lg">
                    6:00 PM
                  </SelectItem>
                  <SelectItem value="18:30" className="rounded-lg">
                    6:30 PM
                  </SelectItem>
                  <SelectItem value="19:00" className="rounded-lg">
                    7:00 PM
                  </SelectItem>
                  <SelectItem value="19:30" className="rounded-lg">
                    7:30 PM
                  </SelectItem>
                  <SelectItem value="20:00" className="rounded-lg">
                    8:00 PM
                  </SelectItem>
                  <SelectItem value="20:30" className="rounded-lg">
                    8:30 PM
                  </SelectItem>
                  <SelectItem value="21:00" className="rounded-lg">
                    9:00 PM
                  </SelectItem>
                </SelectContent>
              </Select>
              {errors.reservationTime && (
                <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                  <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                  {errors.reservationTime}
                </p>
              )}
            </div>
          </div>

          <Button
            type="submit"
            className="w-full h-14 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Securing Your Table...
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5" />
                Confirm Reservation
              </div>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
