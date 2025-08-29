import { Book } from "./types";

export const BOOKS: Book[] = [
  { id: "1", title: "The Pragmatic Programmer", author: "Hunt & Thomas", year: 1999, rating: 4.7, genres: ["Tech","Nonfiction"], description: "Classic software craftsmanship lessons.", cover: "/covers/Programmer.jpg", favorite: false },
  { id: "2", title: "Clean Code", author: "Robert C. Martin", year: 2008, rating: 4.6, genres: ["Tech","Nonfiction"], description: "Guidelines for writing clean code.", cover: "/covers/cleancode.jpg", favorite: false },
  { id: "3", title: "Project Hail Mary", author: "Andy Weir", year: 2021, rating: 4.5, genres: ["Sci-Fi"], description: "One astronaut, one mission, one unlikely ally.", cover: "/covers/hailmary.jpg", favorite: false },
  { id: "4", title: "The Night Circus", author: "Erin Morgenstern", year: 2011, rating: 4.2, genres: ["Fantasy"], description: "A mysterious circus and a duel of magicians.", cover: "/covers/nightcircus.jpg", favorite: false },
  { id: "5", title: "Invisible Cities", author: "Italo Calvino", year: 1972, rating: 4.1, genres: ["Literary"], description: "Marco Polo describes fantastical cities to Kublai Khan.", cover: "/covers/invisiblecities.jpg", favorite: false },
  { id: "7", title: "Atomic Habits", author: "James Clear", year: 2018, rating: 4.5, genres: ["Self-Help","Nonfiction"], description: "A guide to building good habits and breaking bad ones.", cover: "/covers/atomichabits.jpg", favorite: false },
  { id: "8", title: "Dune", author: "Frank Herbert", year: 1965, rating: 4.6, genres: ["Sci-Fi","Classic"], description: "Epic science fiction saga of politics and power.", cover: "/covers/dune.jpg", favorite: false },
  { id: "9", title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, rating: 4.7, genres: ["Fantasy","Classic"], description: "Bilbo Baggins embarks on an unexpected journey.", cover: "/covers/hobbit.jpg", favorite: false },
  { id: "10", title: "Thinking, Fast and Slow", author: "Daniel Kahneman", year: 2011, rating: 4.3, genres: ["Psychology","Nonfiction"], description: "Explores two systems that drive the way we think.", cover: "/covers/thinkingfastslow.jpg", favorite: false },
  { id: "11", title: "The Martian", author: "Andy Weir", year: 2014, rating: 4.4, genres: ["Sci-Fi"], description: "A stranded astronaut fights to survive on Mars.", cover: "/covers/martian.jpg", favorite: false },
  { id: "12", title: "Sapiens", author: "Yuval Noah Harari", year: 2011, rating: 4.5, genres: ["History","Nonfiction"], description: "A brief history of humankind.", cover: "/covers/sapiens.jpg", favorite: false },
  { id: "13", title: "The Alchemist", author: "Paulo Coelho", year: 1988, rating: 4.2, genres: ["Fable","Literary"], description: "A shepherd's journey to find his personal legend.", cover: "/covers/alchemist.jpg", favorite: false },
  { id: "14", title: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951, rating: 4.0, genres: ["Classic","Literary"], description: "Holden Caulfield's story of teenage angst.", cover: "/covers/catcher.jpg", favorite: false },
  { id: "15", title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, rating: 4.8, genres: ["Classic","Literary"], description: "A novel of racial injustice in the Deep South.", cover: "/covers/mockingbirdcover.jpg", favorite: false },
  { id: "16", title: "The Lean Startup", author: "Eric Ries", year: 2011, rating: 4.3, genres: ["Business","Tech"], description: "How today's entrepreneurs use continuous innovation.", cover: "/covers/leanstartup.jpg", favorite: false },
  { id: "17", title: "Norwegian Wood", author: "Haruki Murakami", year: 1987, rating: 4.1, genres: ["Literary","Romance"], description: "A story of loss and sexuality in 1960s Tokyo.", cover: "/covers/norwegianwood.jpg", favorite: false },
  { id: "18", title: "The Road", author: "Cormac McCarthy", year: 2006, rating: 4.2, genres: ["Literary","Post-Apocalyptic"], description: "A father and son journey through a ruined America.", cover: "/covers/road.jpg", favorite: false },
  { id: "19", title: "Educating Esmé", author: "Esmé Raji Codell", year: 1999, rating: 4.0, genres: ["Memoir","Education"], description: "A teacher's diary of her first year in the classroom.", cover: "/covers/esme.jpg", favorite: false },
  { id: "20", title: "The Art of War", author: "Sun Tzu", year: -500, rating: 4.3, genres: ["Classic","Nonfiction"], description: "Ancient Chinese military treatise.", cover: "/covers/artofwar.jpg", favorite: false },
];

export let books = [...BOOKS];
