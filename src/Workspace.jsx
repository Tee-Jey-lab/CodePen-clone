import { Panel, Group, Separator } from 'react-resizable-panels';
import { useState , useEffect } from 'react';

function Workspace({ position, code, setCode, myHTML, setMyHTML, myCSS, setMyCSS, myJS, setMyJS, selectedProject }) {
    const [ html, setHtml ] = useState('');
    const [ css, setCss ] = useState('');
    const [ js, setJs ] = useState('');
    const [ side, setSide ] = useState(null);

    const fileLink = `
        <html>
        <head>
        <style>${css}</style>
        </head>
        <body style="background: inherit; color: black; padding: 10px; margin: 0;">
        ${html}
        <script>${js}</script>
        </body>
        </html>
    `;

    useEffect(() => {
    if (selectedProject) {
        setHtml(selectedProject.html || '');
        setCss(selectedProject.css || '');
        setJs(selectedProject.js || '');
    }
}, [selectedProject]);

    useEffect(() => {
        setCode(fileLink)
        setMyHTML(html)
        setMyCSS(css)
        setMyJS(js)
    }, [html, css, js])

    useEffect(()=>{
        if (position === "Left") {
            setSide(true)
        } else if (position === "Right") {
            setSide(false)
        } else {setSide(null)}
    }, [position])

    if (position === "Top") {
        return (
            <>
                <Group className='top-main' orientation='vertical' style={{ height: '94vh' }}>
                    <Panel className='panel' minSize={25}>
                        <Group className='code'>
                        <Separator className="resizer" />
                            <Panel className='textarea' minSize="13%">
                                <textarea placeholder='HTML...'
                                    value={html}
                                    onChange={(e) => setHtml(e.target.value)}
                                ></textarea>
                            </Panel>
                            <Separator className="resizer" />
                            <Panel className='textarea' minSize="11%">
                                <textarea placeholder='CSS...'
                                    value={css}
                                    onChange={(e) => setCss(e.target.value)}
                                ></textarea>
                            </Panel>
                            <Separator className="resizer" />
                            <Panel className='textarea' minSize="9%">
                                <textarea placeholder='JS...'
                                    value={js}
                                    onChange={(e) => setJs(e.target.value)}></textarea>
                            </Panel>
                        </Group>
                    </Panel>
                    <Separator className="row-resizer" />
                    <Panel className='liveFrame-container'>
                        <div className="liveFrame">
                            <iframe id="liveFrame" srcDoc={fileLink}></iframe>
                        </div>
                    </Panel>
                </Group>
            </>
        )
    } else {
        return (
            <>
                <Group className='side-main' orientation='horizontal' style={{height: '94vh'}}>
                    {side ? <Panel  className='panel' minSize={75}>
                        <Group orientation='vertical'>
                            <Separator className='row-resizer' />
                            <Panel className='textarea' minSize={35}>
                                <textarea
                                    value={html}
                                    onChange={(e) => setHtml(e.target.value)}
                                    placeholder='HTML...'></textarea>
                            </Panel>
                            <Separator className='row-resizer' />
                            <Panel className='textarea' minSize={35}>
                                <textarea
                                    value={css}
                                    onChange={(e) => setCss(e.target.value)}
                                    placeholder='CSS...'></textarea>
                            </Panel>
                            <Separator className='row-resizer' />
                            <Panel className='textarea' minSize={35}>
                                <textarea
                                    value={js}
                                    onChange={(e) => setJs(e.target.value)}
                                    placeholder='JS...'></textarea>
                            </Panel>
                        </Group>
                    </Panel> 
                    : <Panel className='liveFrame-container'>
                        <div className="liveFrame">
                            <iframe id="liveFrame" srcDoc={fileLink}></iframe>
                        </div>
                    </Panel>}
                    <Separator className='resizer' />
                    {side ? <Panel className='liveFrame-container'>
                        <div className="liveFrame">
                            <iframe id="liveFrame" srcDoc={fileLink}></iframe>
                        </div>
                    </Panel> 
                    : <Panel  className='panel' minSize={75}>
                        <Group orientation='vertical'>
                            <Separator className='row-resizer' />
                            <Panel className='textarea' minSize={35}>
                                <textarea
                                    value={html}
                                    onChange={(e) => setHtml(e.target.value)}
                                    placeholder='HTML...'></textarea>
                            </Panel>
                            <Separator className='row-resizer' />
                            <Panel className='textarea' minSize={35}>
                                <textarea
                                    value={css}
                                    onChange={(e) => setCss(e.target.value)}
                                    placeholder='CSS...'></textarea>
                            </Panel>
                            <Separator className='row-resizer' />
                            <Panel className='textarea' minSize={35}>
                                <textarea
                                    value={js}
                                    onChange={(e) => setJs(e.target.value)}
                                    placeholder='JS...'></textarea>
                            </Panel>
                        </Group>
                    </Panel>}
                </Group>
            </>
        )
    }
}

export default Workspace