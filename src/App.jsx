import React from 'react'
import Header from './components/Header'
import './App.css'
import { Typography } from '@mui/material'
import Cards from './components/Cards'

const courseList = [
  {
    image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fgxgajfpd9wpk54wp1grm.jpeg",
    heading: "Full stack MERN Engineering",
    description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Incidunt ut tempore quaerat ipsa dolor, qui nihil illo quae nostrum aliquam accusantium officia,"
  },
  {
    image: "https://tudiplearning.com/wp-content/uploads/2024/10/basic-javawith-springboot.png",
    heading: "Backend Engineering",
    description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Incidunt ut tempore quaerat ipsa dolor, qui nihil illo quae nostrum aliquam accusantium officia,"
  },
  {
    image: "https://d2nzy1qhita6w.cloudfront.net/media/magefan_blog/data-analysis-skills-duties-responsibilities.jpeg",
    heading: "DATA ANALYSIS",
    description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Incidunt ut tempore quaerat ipsa dolor, qui nihil illo quae nostrum aliquam accusantium officia,"
  },
]

const App = () => {
  return (
    
    <>
      <Header />

      <div style={{marginTop: '30px', marginBottom:'20px'}}>
        <Typography variant='h3' align='center'>
        Welcome to Acciojob
      </Typography><br/>
      <Typography variant='body2' align='center'>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Incidunt ut tempore quaerat ipsa dolor, qui nihil illo quae nostrum aliquam accusantium officia, ullam fugiat ipsam quasi aperiam quo eaque! Placeat.
      </Typography>
      </div>
       <Typography variant='h4' align='center'>Our amazing Courses</Typography>
      <div style={{display:'flex', gap:'16px', flexWrap:'wrap', justifyContent:'center', marginTop:'20px', paddingBottom:'100px'}}>
       
        {
          courseList.map((course, index)=> <Cards key={index} image = {course.image} description={course.description} heading={course.description}/>)
        }
      </div>
      <footer>
        <Typography align='center'>
          Made with❤️ by Piyush
        </Typography>
      </footer>
      
    </>

  )
}

export default App