import { Facebook, Instagram } from "lucide-react";

export const BUSINESS_INFO = {
  name: "XVI BARBER LENS",
  address: "38 Rue de la Paix, 62300 Lens",
  phone: "06 29 90 60 44",
  phone_link: "tel:0629906044",
  whatsapp_link: "https://wa.me/33629906044",
  sms_link: "sms:0629906044",
  booking_url: "https://www.planity.com/xvi-barber-62300-lens",
  socials: [
    { name: "Instagram", url: "https://instagram.com", icon: Instagram },
    { name: "Facebook", url: "https://facebook.com", icon: Facebook },
  ],
};

export const NAV_LINKS = [
  { href: "services", label: "Prestations" },
  { href: "ai-stylist", label: "Style AI" },
  { href: "gallery", label: "Galerie" },
  { href: "testimonials", label: "Avis" },
  { href: "contact", label: "Contact" },
  { href: "contact-form", label: "Message" },
];

export const SERVICES = [
  {
    title: "Coupe de Cheveux",
    description: "Une coupe précise et stylée, adaptée à votre visage et à vos envies.",
    price: "25€",
  },
  {
    title: "Taille de Barbe",
    description: "Taille, contour et soin pour une barbe impeccable et soignée.",
    price: "15€",
  },
  {
    title: "Rasage Traditionnel",
    description: "L'expérience authentique du rasage à l'ancienne, avec serviette chaude.",
    price: "20€",
  },
  {
    title: "Soin du Visage",
    description: "Nettoyage en profondeur, hydratation et relaxation pour une peau saine.",
    price: "30€",
  },
  {
    title: "Pack 'Le XVI'",
    description: "L'expérience complète : coupe de cheveux, taille de barbe et soin du visage.",
    price: "60€",
  },
  {
    title: "Coupe Enfant",
    description: "Une coupe adaptée pour les plus jeunes, avec patience et savoir-faire.",
    price: "18€",
  },
];

export const OPENING_HOURS = [
    { day: "Dimanche", hours: "14:00 – 20:00" },
    { day: "Lundi", hours: "10:00 – 20:00" },
    { day: "Mardi", hours: "10:00 – 20:00" },
    { day: "Mercredi", hours: "10:00 – 20:00" },
    { day: "Jeudi", hours: "10:00 – 20:00" },
    { day: "Vendredi", hours: "10:00 – 20:00" },
    { day: "Samedi", hours: "10:00 – 20:00" },
];

export const TESTIMONIALS = [
    {
        quote: "Le meilleur barbier de Lens, sans hésitation. Ambiance au top, coupe parfaite. Je recommande à 100%.",
        author: "Alexandre D.",
    },
    {
        quote: "Très professionnel, à l'écoute et de très bon conseil. Ma barbe n'a jamais été aussi bien taillée.",
        author: "Julien M.",
    },
    {
        quote: "Un vrai moment de détente. Le rasage traditionnel est une expérience incroyable. Service premium.",
        author: "Kevin L.",
    },
    {
        quote: "L'équipe est super sympa et le salon est magnifique. On se sent tout de suite à l'aise. La qualité est au rendez-vous.",
        author: "Thomas R.",
    },
];

export const MAP_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2541.597627415413!2d2.828978015730796!3d50.4319409794728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47dd3080c10350d7%3A0xb1495c3b8f1076b1!2s38%20Rue%20de%20la%20Paix%2C%2062300%20Lens%2C%20France!5e0!3m2!1sfr!2sfr!4v1721234567890!5m2!1sfr!2sfr";
