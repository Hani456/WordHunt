import React from "react";
import categories from "../Js/Category";

const Section = (props) =>{
    const {word,setWord,category,setCategory} = props;
    // const {gettingData} = props;
    // const [word,setWord] = useState("");
    // const [category,setCategory] = useState("en");

    const handleWordChange = (event) =>{
        setWord(event.target.value);
       // gettingData(event.target.value,setWord,category,setCategory)
    }

    const handleCategory = (event) =>{
        setCategory(event.target.value);
       // gettingData(word,setWord,category,setCategory);
    }

    return(
        <div className="d-flex align-items-center justify-content-evenly gap-4">
            <div className="form-floating w-50">
                <textarea className="form-control" id="floatingTextarea" placeholder="Enter Word" onChange={handleWordChange} value={word}></textarea>
                <label htmlFor="floatingTextarea" className="lbl">Word</label>
            </div>
            <div className="form-floating w-50">
                <select className="form-select lbl" id="floatingSelect"  aria-label="Floating label select example" onChange={handleCategory} value={category}>
                    {categories.map((eachCategory)=>{
                        return <option key={eachCategory?.label} value={eachCategory?.label} className="lbl">{eachCategory?.value}</option>
                    })}
                </select>
                <label htmlFor="floatingSelect" className="lbl">Select language</label>
            </div>
        </div>
    )
}

export default Section