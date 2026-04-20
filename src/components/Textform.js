import React ,{ useState} from 'react';


export default function TextForm(props) {
  const [text, setText] = useState('');
const handleUpClick = ()=>{
let textarea = document.getElementById("myBox");
  let newText = text.toUpperCase();
  setText(newText);
  textarea.value = '';
props.showAlert("Converted to uppercase", "success");

}
const copyText = ()=>{
  let text = document.getElementById("myBox");
  text.select();
  text.value = '';
  navigator.clipboard.writeText(text.value);
props.showAlert("Text Copied", "success");
}
const handleReset=()=>{
setText('');
}

const handleLoClick = ()=>{

  let newText = text.toLowerCase();
  setText(newText);
props.showAlert("Converted to lowercase","warning");

}
const handleFilterText = ()=>{

  let newText = text.trim();
  setText(newText);


}
  const handleOnChange = (event)=>{
    
setText(event.target.value);
  }

  const printPage = () => {
    window.print();
  }
  return (
    <>
    <div className="container" style={{color:props.mode==="dark"?'white':'black'}} >
   <h1>{props.heading}</h1>
<div className="mb-3">
 
  <textarea className="form-control"    
  style={{backgroundColor:props.mode==="dark"?'gray':'white',color:props.mode==="dark"?'white':'black',cursor:'pointer'}} value={text}   onChange={handleOnChange} id="myBox" rows="10"></textarea>
</div>
<button className="btn btn-primary"onClick={handleUpClick}>convert to upperCase</button>
<button className="btn btn-primary mx-3"onClick={handleLoClick}>convert to LowerCase</button>
<button className="btn btn-primary mx-3"onClick={handleFilterText}>Text length</button>
<button className="btn btn-primary mx-3"onClick={copyText}>copy Text</button>
<button className="btn btn-primary mx-3"onClick={handleReset}>Reset button</button>
<button className="btn btn-primary mx-3"onClick={printPage}>Print button</button>
    </div>
    <div className="container" style={{color:props.mode==="dark"?'white':'black'}} >
      <h1>Your Text summary</h1>
  <p>{text.trim().split(/\s+/).filter(Boolean).length} words and {text.length} characters</p>
      <p> {0.008*text.split(" ").length} minutes read the word</p>
      <h1>Preview</h1>
      <p>{text.length>0?text:"Enter the text above to preview the text"}</p>
    </div>
    </>
  )
}
