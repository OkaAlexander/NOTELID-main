export interface AreaOfOperation {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const areasOfOperation: AreaOfOperation[] = [
  {
    id: "agriculture",
    title: "Agriculture",
    description:
      "We aim to train and support passionate yet underprivileged young people, encouraging them to develop an interest in agriculture (agribusiness) as a key source of income and to boost adequate food supplies for local and international consumption. To achieve this, we sponsor every interested person by providing a suitable environment, logistics, and startup capital within our scope of operation. These individuals must adhere to our flexible basic rules and regulations.",
    image: "/images/areas/agriculture.jpeg",
  },
  {
    id: "education",
    title: "Education",
    description:
      "We ensure that every passionate young person receives our full support in any field to excel in their educational career through creativity and innovation. We provide these young individuals with basic needs to help them manage their educational activities smoothly. However, we encourage them to take these fields seriously as side activities to help them achieve their goals in life.",
    image: "/images/areas/education.jpg",
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship",
    description:
      "We aim to train and empower passionate young individuals to develop small-scale businesses for rapid growth. Young people with a dedicated entrepreneurial mindset are one of the most effective and quickest ways to eradicate poverty and reduce youth unemployment. We fervently hope that all young individuals in our program receive our support to boost their existing small-scale businesses and start new ones as well.",
    image: "/images/areas/entrepreneurship.jpg",
  },
  {
    id: "technology",
    title: "Technology",
    description:
      "In this modern era, technology directly creates jobs, with the ICT sector being one of the largest employers and expected to remain so. We support talented but underprivileged young people to unearth their true potential through creativity and innovation.",
    image: "/images/areas/technology.jpg",
  },
];
