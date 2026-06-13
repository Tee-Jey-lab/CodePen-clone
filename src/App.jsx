import { useState, useEffect } from "react";
import Homepage from "./Homepage";
import Workspace from "./Workspace";
import "./App.css";

function App() {
  const [ togglePage, setTogglePage ] = useState(true)
  const [ toggleLayout, setToggleLayout ] = useState(true)
  const [ layout, setLayout ] = useState('Top')
  const [ title, setTitle ] = useState('');
  const [ code, setCode ] = useState('');
  const [ myHTML, setMyHTML ] = useState('');
  const [ myCSS, setMyCSS ] = useState('');
  const [ myJS, setMyJS ] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [ myProjects, setMyProjects ] = useState(() => {
      const saved = localStorage.getItem('myProjects');
      return saved ? JSON.parse(saved) : [];
    });

  const layouts = ['Top', 'Left', 'Right'];

  const handleClear =()=> {
    setTogglePage(true);
    setTitle('')
  }

  const handleSave = () => {
    if (title.trim() === '' || myHTML.trim() === '') return;
    const properTitle = title.charAt(0).toUpperCase() + title.slice(1);

    if (selectedProject) {
        setMyProjects(myProjects.map((p) =>
            p === selectedProject
                ? { ...p, title: properTitle, code: code, html: myHTML, css: myCSS, js: myJS }
                : p
        ));
    } else {
        setMyProjects([...myProjects, { title: properTitle, code: code, html: myHTML, css: myCSS, js: myJS }]);
    }

    handleClear();
  };

  useEffect(()=> {
    localStorage.setItem('myProjects', JSON.stringify(myProjects));
  }, [ myProjects ])

  return (
    <>
      {togglePage ? <button id="newPen" onClick={() => setTogglePage(false)}>New Pen</button> : <div id="panel">
          <input type="text" id="title" 
            className="glyphicon" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Untitled? &#x270f;" />

          <div id="controls">
            <button
              onClick={handleSave}
            >Save</button>
            <button 
              onClick={handleClear}
            >Leave</button>
            <div className="dropdown">
              <div className={`select  ${toggleLayout ? '' : 'select-checked'}`} onClick={() => {
                setToggleLayout(!toggleLayout)
              }}>
                <span className="selected">{layout}</span>
              </div>
              <ul className={`menu ${toggleLayout ? '' : 'menu-open'}`}>
                {layouts.map(l => (
                  <li key={l} onClick={() => {
                    setLayout(l);
                    setToggleLayout(true);
                  }}>
                    {l}
                  </li>
                  ))
                }
              </ul>
            </div>
          </div>
          
        </div>
      }
      {
        togglePage
        ? <Homepage projects={myProjects} setMyProjects={setMyProjects} 
            onOpen={(project) => {
            setSelectedProject(project);
            setTitle(project.title);
            setTogglePage(false);
            }} />
        : <Workspace position={layout}
            code={code} setCode={setCode} 
            myHTML={myHTML} setMyHTML={setMyHTML}
            myCSS={myCSS} setMyCSS={setMyCSS}
            myJS={myJS} setMyJS={setMyJS}
            selectedProject={selectedProject}
             />
      }
    </>
  )
}

export default App