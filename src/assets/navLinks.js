//Technologie Logos
import HTML from '../assets/icons8-html-96.png'
import CSS from '../assets/icons8-css-96.png'
import JS from '../assets/icons8-javascript-96.png'
import react from '../assets/icons8-react-100.png'
import NODEJS from '../assets/icons8-node-js-96.png'
import MONGODB from '../assets/icons8-mongodb-96.png'
import AWS from '../assets/icons8-aws-96.png'

//Project Imports
import pokedex from "../assets/Pokedex.webp"
import drinkMaster from "../assets/drinkmaster.webp"
import personDetector from "../assets/persondetector.webp"
import weatherDashboard from "../assets/weather-dashboard-img.webp"

export const navLinks = [
    {id:0, name: "Home", path:'#top' },
    {id:1, name: "About", path:'#about' },
    {id:2, name: "Projects", path:'#projects' },
    {id:3, name: "Contact", path:'#contact' }
]

export const techBannerImages = [
    {img:HTML, name:"HTML",id:0},
    {img:CSS, name:"CSS",id:1},
    {img:JS, name:"Javascript",id:2},
    {img:react, name:"React",id:3},
    {img:NODEJS, name:"Node JS",id:4},
    {img:MONGODB, name:"Mongo DB",id:5},
    {img:AWS, name:"Amazon Web Services",id:6}  
]

export const projectList = [
     {
        id:0,
        name:"Person Detector",
        src:"https://person-detector-eta.vercel.app/",
        code:"https://github.com/BertaRyan/person-detector",
        tech:["React","node JS", 'Express', "PostgreSQL", "Knex.JS","bcrypt", "JS", "API"],
        displayImage: personDetector,
        btnName: "View Project",
        insights: "Building the Person Detector application helped me strengthen my full-stack development skills using React, Node.js, and Express. I gained hands-on experience integrating the Clarifai API for facial recognition, building REST API endpoints, implementing user authentication, and connecting a PostgreSQL database. This project also helped me better understand how front-end and back-end systems work together to create a functional application."
    },
    {
        id:1,
        name:"Pokedex",
        src:"https://pokedex-snowy-nine-54.vercel.app/",
        code:"https://github.com/BertaRyan/pokedex",
        tech:["React","HTML", "CSS", "JS", "API"],
        displayImage: pokedex,
        btnName: "View Project",
        insights: "Building the Pokémon project helped me strengthen my understanding of React, component-based architecture, and managing state with hooks. I also gained experience working with external APIs, fetching and displaying dynamic data, handling user interactions, and creating a responsive interface."
    },
    {
        id:2,
        name:"Cocktail Recipes",
        src:"https://drink-master-five.vercel.app/",
        code:"https://github.com/BertaRyan/drink_master",
        tech:["React","React Router", "CSS", "JS", "API"],
        displayImage: drinkMaster,
        btnName: "View Project",
        insights: "Building the DrinkMaster application helped me improve my skills with React, React Router, and working with external APIs. I gained hands-on experience fetching and filtering dynamic data, implementing search functionality, managing application state, and creating a responsive user experience with reusable components."
    },
    {
        id:3,
        name:"Weather Dashboard",
        src:"https://weather-app-olive-ten-99.vercel.app/",
        code:"https://github.com/BertaRyan/weather-app",
        tech:["React","React Router", "Dynamic Routes", "Styled Components", "CSS", "JS", "API"],
        displayImage: weatherDashboard,
        btnName: "View Project",
        insights: "Building this weather dashboard strengthened my understanding of working with third-party APIs, handling asynchronous data, and transforming raw JSON responses into meaningful, user-friendly information. This project also improved my skills in dynamic rendering, state management, responsive design, and creating an intuitive user experience."
    }
   
]