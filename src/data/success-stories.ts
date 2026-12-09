export interface SuccessStory {
  id: string;
  name: string;
  title: string;
  location: string;
  field: "Technology" | "Agriculture" | "Education" | "Communication";
  date: string;
  image: string;
  story: string;
}

export const successStories: SuccessStory[] = [
  {
    id: "sarah",
    name: "Sarah",
    title: "Bridging the Digital Divide",
    location: "Tamale, Ghana",
    field: "Technology",
    date: "June 17, 2024",
    image: "/images/stories/ev2.jpg",
    story:
      "Sarah grew up in Tamale, a city in northern Ghana with limited access to technology. She had a passion for computers but lacked resources and support. Through Idea Focus's tech training program, Sarah received a scholarship to attend coding boot camps and workshops. She excelled in her studies and eventually developed an app to help local farmers manage their crops more efficiently. Today, Sarah runs her own tech startup in Tamale, employing over 50 people and creating digital solutions to empower other rural communities in Ghana.",
  },
  {
    id: "kwame",
    name: "Kwame",
    title: "Innovating in Education",
    location: "Accra, Ghana",
    field: "Technology",
    date: "June 17, 2024",
    image: "/images/stories/ev2.jpg",
    story:
      "Kwame was a high school teacher in Accra who struggled with outdated teaching materials and methods. After attending a Idea Focus seminar on innovative educational practices, he received a grant to develop interactive e-learning modules for his students. These modules included videos, quizzes, and interactive simulations, significantly improving student engagement and performance. Kwame's approach has now been adopted by several schools across the country, transforming the educational landscape in Ghana.",
  },
  {
    id: "amina",
    name: "Amina",
    title: "Revolutionizing Agriculture",
    location: "Tamale, Ghana",
    field: "Agriculture",
    date: "June 17, 2024",
    image: "/images/stories/ev2.jpg",
    story:
      "Amina, a young farmer from Tamale, faced numerous challenges due to traditional farming methods and unpredictable weather patterns. Through Idea Focus's agricultural training program, she learned about sustainable farming practices and the use of technology in agriculture. With the help of a microloan from Idea Focus, Amina implemented drip irrigation and solar-powered pumps on her farm. Her yield increased by 40%, and she now trains other local farmers, creating a ripple effect of sustainable agriculture in her community.",
  },
  {
    id: "thabo",
    name: "Thabo",
    title: "Advancing Communication",
    location: "Kumasi, Ghana",
    field: "Communication",
    date: "June 17, 2024",
    image: "/images/stories/ev2.jpg",
    story:
      "Thabo, a university student in Kumasi, had a keen interest in journalism but lacked practical experience. Idea Focus offered him an internship at a local radio station where he learned the ropes of news reporting and broadcasting. His talent and dedication earned him a scholarship to study communication in the UK. Today, Thabo is a renowned journalist known for his investigative reporting and has won several awards for his contributions to media transparency and freedom of speech in Ghana.",
  },
  {
    id: "zainab",
    name: "Zainab",
    title: "Empowering Through Education",
    location: "Cape Coast, Ghana",
    field: "Education",
    date: "June 17, 2024",
    image: "/images/stories/ev2.jpg",
    story:
      "Zainab, from a rural village near Cape Coast, had limited access to quality education. Determined to make a difference, she joined Idea Focus's educational outreach program, which provided her with training and resources to start a community library. The library offers books, internet access, and educational programs for children and adults. Zainab's initiative has improved literacy rates in her village and inspired many young girls to pursue their education.",
  },
  {
    id: "joseph",
    name: "Joseph",
    title: "Tech Innovation for Social Good",
    location: "Kumasi, Ghana",
    field: "Technology",
    date: "June 17, 2024",
    image: "/images/stories/ev1.jpg",
    story:
      "Joseph, an aspiring software developer from Kumasi, struggled with limited access to advanced coding resources. Through Idea Focus's mentorship program, he was paired with an experienced tech mentor who guided him through developing his own software projects. Joseph created a mobile app that connects unemployed youth with job opportunities in their area. The app has been downloaded by thousands of users, helping to reduce unemployment rates and providing a model for tech-driven social innovation in Ghana.",
  },
];
