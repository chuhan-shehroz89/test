import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './style.css'


// ----------------lecture # 5-----------------
// Rule # 1--> do erveryhting in the function(we can say a function is a component)
// Rule # 2-->always use a return function
// Rule # 3-->first letter of component should b capital 
// Rule # 4-->component is called in the form of tags
// Rule # 5-->when you want to return more than 1 elemetn form a component you should use aparent tag(Div)
// Rule # 6-->inline styling Styling we use style attribute with {{}}
// Rule # 7--internal css ka lia object banna ha (prefere ni ha )
// Rule # 8-->External css ka lia we have to create an external file and import that file in your actual file(class ka a pna className ka attribte use krna ha )
// Rule # 9-->agr ap na js work is before return statement 
// Rule # 10-->structure work is after retuen statement
// Rule # 11-->if you wan to sue js in structur {}

function Name() {
  let headstyle={
    backgroundColor:'blue',
    color:'yellow'
  }
  return <h1 style={headstyle}>shehroz</h1>,
<em>shehroz chuhan</em>
}


function name2() {
  return <>
  <h1>.com</h1>
  </>
  
}

function Name1() {
  return <>
  <h1 className='y'>helo mr shehrox</h1>
  <h2 style={{backgroundColor:'AccentColor'}}>Muhammad ishaq chuhan </h2>
  
  </>
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Name/>
    <Name1/>
    <name2/>
  </StrictMode>,
)
