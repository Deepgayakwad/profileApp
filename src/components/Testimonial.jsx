import React from 'react';
import Card from "./Card";
import {FaLessThan, FaGreaterThan } from "react-icons/fa";
import {useState} from "react";


function Testimonial(props){
       
    let reviews = props.reviews;
    
    const [index,setIndex] = useState(0);

    function leftShiftHandler(){
         if(index-1 < 0){
             setIndex(reviews.length-1);
         }
         else{
             setIndex(index-1);
         }
    }

    function rightShiftHandler(){

         if(index + 1 == reviews.length){
            setIndex(0);
         }
         else{
            setIndex(index+1);
         }

    }

    function surpriseHandler(){
        let randomIndex = index;
        while (randomIndex === index) {
            randomIndex = Math.floor(Math.random() * reviews.length);
        }
        setIndex(randomIndex);
    }
      return (

        <div className="w-[40vw] md:[700px] bg-white flex flex-col justify-center items-center 
        mt-10 p-10 transition-all duration-700 hover:shadow-xl rounded-md">
              <Card review={reviews[index]}></Card>
              <div className=" flex mt-12 justify-center gap-[20px] text-violet-400 font-bold">
                       <button onClick={leftShiftHandler} className="cursor-pointer hover:text-violet-500"><FaLessThan/> </button>
                       <button onClick={rightShiftHandler} className="cursor-pointer hover:text-violet-500"><FaGreaterThan/> </button>
                </div>
             
                 <div className="flex mt-8 justify-center bg-violet-400 h-[50px] w-[200px] mx-200 rounded-xl text-white text-2xl hover:bg-violet-600 cursor-pointer">
                    <button onClick={surpriseHandler} className="cursor-pointer">Surprise Me</button>
                 </div>            
        </div>

      );
};

export default Testimonial;