function Homepage({projects, setMyProjects, onOpen}) {

    const handleDel =(e) => {
        const filteredProjects = projects.filter((_, index) => index !== e)

        setMyProjects(filteredProjects)
    }

    return (<>
        <main className="display">
            <h1>React Code Emulator</h1>
            <h4>Collection</h4>
            <div className="myProjects">
                {projects.map((project, index) => {
                    return <div className="project" key={index}  onClick={() => onOpen(project)}>
                        <iframe srcDoc={project.code}></iframe>
                        <label>
                            <input type="text" value={project.title} readOnly />
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDel(index);
                                }}
                            ><span className="glyphicon">&#xe020;</span></button> 
                        </label>
                    </div>
                })}
            </div>
        </main>
    </>)
}

export default Homepage