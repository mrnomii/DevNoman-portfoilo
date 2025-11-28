import React from 'react'

function Gallary() {
  return (
    <div>
      <section class="text-gray-600 body-font">
  <div class="container px-5 py-24 mx-auto">
    <div class="flex flex-col text-center w-full mb-20">
      <h1 class="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">My Skills</h1>
      <p class="lg:w-2/3 mx-auto leading-relaxed text-base">A comprehensive overview of my technical skills and expertise in modern web development.</p>
    </div>
    <div class="flex flex-wrap -m-4">
      <div class="lg:w-1/3 sm:w-1/2 p-4">
        <div class="flex relative">
          <img alt="gallery" class="absolute inset-0 w-full h-full object-cover object-center" src="./src/assets/frontend.jpeg"/>
          <div class="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 class="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1"></h2>
            <h1 class="title-font text-lg font-medium text-gray-900 mb-3 text-center">Frontend Development</h1>
            <p class="leading-relaxed text-center ">HTML 
              <br/>
              CSS
              <br/>
              JAVA SCRIPT
              <br/>
              REACT JS 
              <br/>
              NODE JS 
              <br/>
              TAILWIND CSS
            </p>
          </div>
        </div>
      </div>
      <div class="lg:w-1/3 sm:w-1/2 p-4">
        <div class="flex relative">
          <img alt="gallery" class="absolute inset-0 w-full h-full object-cover object-center" src="./src/assets/backend.jpg"/>
          <div class="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 class="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1"></h2>
            <h1 class="title-font text-lg font-medium text-gray-900 mb-3 text-center">Backend Development</h1>
            <p class="leading-relaxed text-center">
              NODE JS 
              <br/>
              EXPRESS JS 
              <br/>
              MySQL
              <br/>
              MangoDB 
              <br/>
              RESTful APIs
              <br/>
              GraphQL
            </p>
          </div>
        </div>
      </div>
      <div class="lg:w-1/3 sm:w-1/2 p-4">
        <div class="flex relative">
          <img alt="gallery" class="absolute inset-0 w-full h-full object-cover object-center" src="./src/assets/Tools-and-Techniques.webp"/>
          <div class="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 class="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1"></h2>
            <h1 class="title-font text-lg font-medium text-gray-900 mb-3 text-center">Tools And Techniques</h1>
            <p class="leading-relaxed text-center">
              Git & GitHub
              <br/>
              VS Code
              <br/>
              Postman
              <br/>
              npm/yarn
              <br/>
              Vite
              <br/>
              Docker
            </p>
          </div>
        </div>
      </div>
      <div class="lg:w-1/3 sm:w-1/2 p-4">
        <div class="flex relative">
          <img alt="gallery" class="absolute inset-0 w-full h-full object-cover object-center" src="./src/assets/programming-languges.webp"/>
          <div class="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 class="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1"></h2>
            <h1 class="title-font text-lg font-medium text-gray-900 mb-3 text-center">Programming Languages</h1>
            <p class="leading-relaxed text-center">
              PYTHON 
              <br/>
              HTML 
              <br/>
              CSS 
              <br/>
              JAVA SCRIPT 
              <br/>
              REACT JS 
              <br/>
              NODE JS
              <br/>
              TAILWIND CSS
              <br/>
              C++
              </p>
          </div>
        </div>
      </div>
      <div class="lg:w-1/3 sm:w-1/2 p-4">
        <div class="flex relative">
          <img alt="gallery" class="absolute inset-0 w-full h-full object-cover object-center" src="./src/assets/database.jpeg"/>
          <div class="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 class="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1"></h2>
            <h1 class="title-font text-lg font-medium text-gray-900 mb-3 text-center">Database</h1>
            <p class="leading-relaxed text-center">
              MongoDB
              <br/>
              MySQL
              <br/>
              Data Modeling
              <br/>
              Database Design
              <br/>
            </p>
          </div>
        </div>
      </div>
      <div class="lg:w-1/3 sm:w-1/2 p-4">
        <div class="flex relative">
          <img alt="gallery" class="absolute inset-0 w-full h-full object-cover object-center" src="./src/assets/softskill.webp"/>
          <div class="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 class="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1"></h2>
            <h1 class="title-font text-lg font-medium text-gray-900 mb-3 text-center">Soft Skills</h1>
            <p class="leading-relaxed text-center">
              Problem Solving
              <br/>
              Team Collaboration
              <br/>
              Communication
              <br/>
              Time Management
              <br/>
              Adaptability
              <br/>
              Project Management
              <br/>
              Critical Thinking
              <br/>
              Continuous Learning
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default Gallary
