import React from 'react'
import { useState,useEffect } from 'react'
import axios from  "axios"                                                                                                                                  
const Feed = () => {
    const [posts, setPosts] = useState([
        {  
            _id :"1",
            image: ".jpg",
            caption:"abstract",
        }
          
    ])
    useEffect(()=>{
axios.get("http://localhost:3000/post").then((res)=>{
//    console.log(res.data);
setPosts(res.data.posts)
   
})},[])
  return (
 
      <section className='feed-section'>
        <h1>FEED</h1>
        {
              posts.length>0?(posts.map((post)=>(
                <div key={post._id} className='post-card'>
                    <img src={post.img} alt="image" />
                    <p>{post.caption}</p>
                </div>
              ))): (<h1>no post available</h1>)
        }
      </section>
 
  )
}

export default Feed
