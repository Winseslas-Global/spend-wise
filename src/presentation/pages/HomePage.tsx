import React from 'react';
// import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { 
  Wallet, 
  PieChart, 
  Shield, 
  Smartphone, 
  Star,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const HomePage: React.FC = () => {
//   const { t } = useTranslation();

  const features = [
    {
      icon: Wallet,
      title: "Gestion des Transactions",
      description: "Suivez toutes vos transactions en temps réel avec une interface intuitive"
    },
    {
      icon: PieChart,
      title: "Analyses & Rapports",
      description: "Visualisez vos dépenses avec des graphiques détaillés et des statistiques"
    },
    {
      icon: Shield,
      title: "Sécurité Avancée",
      description: "Vos données financières sont protégées par un cryptage de niveau bancaire"
    },
    {
      icon: Smartphone,
      title: "Mobile First",
      description: "Accédez à vos finances depuis n'importe où, sur tous vos appareils"
    }
  ];

  const services = [
    {
      title: "Suivi des Dépenses",
      description: "Catégorisez et suivez automatiquement toutes vos dépenses quotidiennes",
      features: ["Catégorisation automatique", "Alertes de budget", "Historique détaillé"],
      image: "https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=500"
    },
    {
      title: "Budgétisation Intelligente",
      description: "Créez des budgets personnalisés et recevez des conseils pour optimiser vos finances",
      features: ["Budgets personnalisés", "Prévisions financières", "Conseils d'épargne"],
      image: "https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=500"
    },
    {
      title: "Analyses Avancées",
      description: "Obtenez des insights détaillés sur vos habitudes de dépenses avec nos outils d'analyse",
      features: ["Graphiques interactifs", "Tendances mensuelles", "Comparaisons périodiques"],
      image: "https://images.pexels.com/photos/4386339/pexels-photo-4386339.jpeg?auto=compress&cs=tinysrgb&w=500"
    },
    {
      title: "Gestion Multi-Comptes",
      description: "Gérez plusieurs comptes et cartes depuis une seule interface centralisée",
      features: ["Synchronisation bancaire", "Vue consolidée", "Transferts simplifiés"],
      image: "https://images.pexels.com/photos/4386292/pexels-photo-4386292.jpeg?auto=compress&cs=tinysrgb&w=500"
    }
  ];

  const testimonials = [
    {
      name: "Marie Dubois",
      role: "Entrepreneur",
      content: "SpendWise m'a aidé à reprendre le contrôle de mes finances. L'interface est intuitive et les analyses sont très utiles.",
      rating: 5
    },
    {
      name: "Jean Martin",
      role: "Étudiant",
      content: "Parfait pour gérer mon budget étudiant. Les alertes m'évitent les découverts et j'économise plus facilement.",
      rating: 5
    },
    {
      name: "Sophie Laurent",
      role: "Freelance",
      content: "Indispensable pour mon activité freelance. Je peux suivre mes revenus et dépenses professionnelles facilement.",
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      name: "Gratuit",
      price: "0",
      period: "/mois",
      features: [
        "Jusqu'à 100 transactions/mois",
        "3 catégories personnalisées",
        "Rapports de base",
        "Support par email"
      ],
      popular: false
    },
    {
      name: "Premium",
      price: "9.99",
      period: "/mois",
      features: [
        "Transactions illimitées",
        "Catégories illimitées",
        "Analyses avancées",
        "Synchronisation bancaire",
        "Support prioritaire"
      ],
      popular: true
    },
    {
      name: "Business",
      price: "19.99",
      period: "/mois",
      features: [
        "Tout Premium inclus",
        "Gestion multi-utilisateurs",
        "API d'intégration",
        "Rapports personnalisés",
        "Support dédié"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Prenez le contrôle de vos{' '}
                <span className="text-green-600">finances</span> avec{' '}
                <span className="text-orange-500">SpendWise</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Une solution complète pour gérer vos dépenses, suivre vos budgets et optimiser vos finances personnelles.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/login">
                  <Button size="lg" className="w-full sm:w-auto">
                    Commencer gratuitement
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Voir la démo
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Gestion financière"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pourquoi choisir SpendWise ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez les fonctionnalités qui font de SpendWise l'outil idéal pour gérer vos finances
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Sections */}
      {services.map((service, index) => (
        <section key={index} className={`py-20 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="rounded-2xl shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Testimonials Section */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ce que disent nos utilisateurs
            </h2>
            <p className="text-xl text-gray-600">
              Découvrez pourquoi des milliers d'utilisateurs font confiance à SpendWise
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-orange-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-4">
            Prêt à transformer votre gestion financière ?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Rejoignez des milliers d'utilisateurs qui ont déjà pris le contrôle de leurs finances avec SpendWise
          </p>
          <Link to="/login">
            <Button size="lg" variant="outline" className="bg-white text-green-600 hover:bg-gray-100">
              Commencer maintenant
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Choisissez votre plan
            </h2>
            <p className="text-xl text-gray-600">
              Des options flexibles pour tous vos besoins financiers
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'ring-2 ring-green-600 shadow-xl' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Plus populaire
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}€</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={plan.popular ? 'primary' : 'outline'}
                  >
                    {plan.name === 'Gratuit' ? 'Commencer gratuitement' : 'Choisir ce plan'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-orange-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Téléchargez SpendWise dès maintenant !
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Disponible sur toutes les plateformes pour une expérience optimale
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-black text-white hover:bg-gray-800">
              App Store
            </Button>
            <Button size="lg" className="bg-green-600 text-white hover:bg-green-700">
              Google Play
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
};


export default HomePage;
