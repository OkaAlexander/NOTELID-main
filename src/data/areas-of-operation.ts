export interface AreaOfOperation {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const areasOfOperation: AreaOfOperation[] = [
  {
    id: "irrigation",
    title: "Affordable Irrigation Technologies",
    description:
      "Promoting affordable irrigation technologies, including rain-gun sprinklers, water pumps and other appropriate systems to support year-round farming, increase productivity and reduce dependence on unpredictable rainfall.",
    icon: "Droplets",
  },
  {
    id: "agricultural-research",
    title: "Agricultural Research and Innovation",
    description:
      "Supporting practical and scientific research into improved crop varieties, soil health, irrigation efficiency, climate-smart agriculture, pest and disease management, sustainable production and modern farming technologies.",
    icon: "Microscope",
  },
  {
    id: "food-research",
    title: "Food Research and Development",
    description:
      "Promoting research into food composition, nutritional value, food quality, food preservation, processing technologies, food contamination, food safety and innovative ways of improving the quality and nutritional value of food.",
    icon: "FlaskConical",
  },
  {
    id: "organic-production",
    title: "Safe Organic Food Production",
    description:
      "Encouraging responsible organic and sustainable food production, protecting soil and water resources, reducing unnecessary chemical exposure and promoting farming methods that support the production of safe, healthy and nutritious food.",
    icon: "Sprout",
  },
  {
    id: "food-safety",
    title: "Food Safety and Quality Assurance",
    description:
      "Promoting Good Agricultural Practices, responsible pesticide management, proper pre-harvest intervals, hygienic food handling, traceability, quality control, appropriate storage and post-harvest management to minimise food contamination and food-related health risks.",
    icon: "ShieldCheck",
  },
  {
    id: "public-health",
    title: "Public Health and Nutrition",
    description:
      "Supporting initiatives that connect safe food production, good nutrition, disease prevention, health education and healthier communities. We recognise that food quality and agricultural practices have important implications for human health and wellbeing.",
    icon: "HeartPulse",
  },
  {
    id: "vocational-education",
    title: "Vocational Education and Skills Development",
    description:
      "Creating opportunities for young people and eligible children of cooperating farmers to acquire practical and employable skills in tailoring, mechanics, carpentry, plumbing, fish farming, driving, building and construction, and other vocational disciplines.",
    icon: "GraduationCap",
  },
  {
    id: "youth-empowerment",
    title: "Youth Economic Empowerment",
    description:
      "Promoting youth participation in agriculture, agribusiness, food processing, irrigation services, transportation, equipment maintenance, marketing and other productive economic activities.",
    icon: "Users",
  },
  {
    id: "environmental-sustainability",
    title: "Environmental Sustainability and Community Development",
    description:
      "Encouraging responsible water utilisation, soil conservation, sustainable land management, appropriate waste management, environmental protection and inclusive rural development.",
    icon: "Globe",
  },
];
