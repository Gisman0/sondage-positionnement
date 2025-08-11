import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Heart, Users, Target } from 'lucide-react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    montant: '',
    commentaire: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Ici, vous pourriez envoyer les données à un serveur
    console.log('Données du sondage:', formData)
    setSubmitted(true)
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <Heart className="mx-auto h-16 w-16 text-red-500 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Merci !</h2>
              <p className="text-gray-600">
                Votre positionnement a été enregistré. Ensemble, nous ferons la différence dans la lutte contre la drépanocytose.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Heart className="h-8 w-8 text-red-500" />
            <Users className="h-8 w-8 text-blue-600" />
            <Target className="h-8 w-8 text-orange-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Sondage de Positionnement
          </h1>
          <p className="text-lg text-gray-600">
            Campagne de Collecte de Fonds pour la Drépanocytose
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Rotary Club de Cotonou le Nautile & Clubs Satellites
          </p>
        </div>

        {/* Formulaire */}
        <Card>
          <CardHeader>
            <CardTitle>Votre Engagement</CardTitle>
            <CardDescription>
              Merci de nous indiquer votre positionnement pour cette campagne de collecte de fonds. 
              Chaque contribution compte dans notre lutte contre la drépanocytose.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Informations personnelles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nom">Nom complet *</Label>
                  <Input
                    id="nom"
                    type="text"
                    value={formData.nom}
                    onChange={(e) => handleInputChange('nom', e.target.value)}
                    required
                    placeholder="Votre nom complet"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    placeholder="votre.email@exemple.com"
                  />
                </div>
              </div>

              {/* Montant de contribution */}
              <div className="space-y-4">
                <Label className="text-base font-semibold">
                  Montant de contribution envisagé (F CFA) *
                </Label>
                <RadioGroup
                  value={formData.montant}
                  onValueChange={(value) => handleInputChange('montant', value)}
                  className="grid grid-cols-1 md:grid-cols-2 gap-3"
                >
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="500000" id="500000" />
                    <Label htmlFor="500000" className="cursor-pointer flex-1">
                      500 000 F CFA
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="1000000" id="1000000" />
                    <Label htmlFor="1000000" className="cursor-pointer flex-1">
                      1 000 000 F CFA
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="1500000" id="1500000" />
                    <Label htmlFor="1500000" className="cursor-pointer flex-1">
                      1 500 000 F CFA
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="2000000" id="2000000" />
                    <Label htmlFor="2000000" className="cursor-pointer flex-1">
                      2 000 000 F CFA
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 md:col-span-2">
                    <RadioGroupItem value="plus2000000" id="plus2000000" />
                    <Label htmlFor="plus2000000" className="cursor-pointer flex-1">
                      Plus de 2 000 000 F CFA
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Commentaire */}
              <div className="space-y-2">
                <Label htmlFor="commentaire">Commentaire (optionnel)</Label>
                <Textarea
                  id="commentaire"
                  value={formData.commentaire}
                  onChange={(e) => handleInputChange('commentaire', e.target.value)}
                  placeholder="Vos commentaires ou suggestions..."
                  rows={3}
                />
              </div>

              {/* Bouton de soumission */}
              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={!formData.nom || !formData.email || !formData.montant}
              >
                Confirmer mon positionnement
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Information supplémentaire */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>
            Ce sondage nous aide à planifier notre campagne de collecte de fonds. 
            Vos informations resteront confidentielles.
          </p>
        </div>
      </div>
    </div>
  )
}

export default App

