import React,{ useEffect,useState } from "react";
import axios from "axios";
import Header from "./Components/Header";
import Section from "./Components/Section";
import Meanings from "./Components/Meanings";

const App = () =>{
  const [meanings,setMeanings] = useState([]);
  const [word,setWord] = useState("");
  const [category,setCategory] = useState("en");
  
 /* const gettingData = (word,setWord,category,setCategory) =>{
    console.log(`Word : ${word} Category : ${category}`);
    const sectionData = {
      word : word,
      setWord : setWord,
      category : category,
      setCategory:setCategory
    }
    retWord = word;
    getDictionaryApi(word,category);
    return sectionData;
  } */

  const getDictionaryApi = async() =>{
    const BASE_URL = `https://api.dictionaryapi.dev/api/v2/entries/${category}/${word}`;
    try{
        const data = await axios.get(BASE_URL);
        console.log(data);
        setMeanings(data.data);
    }
    catch(error){
      setMeanings([]);
    }
  }

  useEffect(()=>{
    getDictionaryApi();
  },[word,category])

  return(
    <div className="container d-flex flex-column gap-4">
      <Header  word={word}/> 
      <Section word={word} setWord={setWord} category={category} setCategory={setCategory} setMeanings={setMeanings}/>
      {/* <Section gettingData = {gettingData}/> */}
      {meanings &&
       <Meanings word={word} category={category} meanings={meanings}/>}
    </div>
  )
}

export default App