import React from 'react';
export const projects=[
  {id:'syncpad', name:'SyncPad',category:'Real-time collaboration',tags:['React','FastAPI','WebSockets'],
   summary:'A shared editor that keeps text and cursors in sync as teammates work on the same document.',
   context:'Two people can edit the same document at the same time. SyncPad makes those edits and cursor movements visible to everyone in the session.',
   decisions:['Built a FastAPI service that broadcasts document changes over WebSockets.','Added JWT authentication and persistent storage so users can return to saved documents.','Tested concurrent sessions with simulated users and automated deployment with Docker and GitHub Actions.'],
   outcome:'The editor supported more than 80 concurrent users, with document changes appearing across browsers in under 100 ms.',
   code:'https://github.com/akarsh286/Syncpad',live:'https://syncpad-nine.vercel.app/'},
  {id:'builder',name:'AI Website Builder',category:'Developer tools',tags:['Next.js','TypeScript','FastAPI'],
   summary:'A prompt-to-website tool that turns a plain-language brief into a React layout with a live preview.',
   context:'Someone with an idea for a website should be able to see a first draft before writing a component. I built this project for the GenIgnite Hackathon.',
   decisions:['Connected a Next.js interface to a FastAPI backend that processes the user’s brief.','Rendered generated React layouts in a live preview.','Validated generated output and provided a fallback screen for unexpected responses.'],
   outcome:'The project reached the GenIgnite Hackathon finals.',
   code:'https://github.com/akarsh286/AI-BUILDER'}
];
export function ProjectArt({id}){
  if(id==='syncpad')return <div className="project-art editor-art" role="img" aria-label="Illustration of two collaborators editing a shared React component in SyncPad."><div className="art-lines"/><div className="editor-window"><div className="editor-bar"><i/><i/><i/><span>SyncPad</span></div><div className="editor-main"><div className="editor-rail">⌘<br/>▤<br/>⑂</div><div className="editor-content"><div className="editor-tab">◇ &nbsp; App.jsx</div><div className="code-lines"><b>1</b><code><em>import</em> React <em>from</em> <strong>'react'</strong></code><b>2</b><code> </code><b>3</b><code><em>export default function</em> <u>App</u>() {'{'}</code><b>4</b><code>  <em>return</em> (</code><b>5</b><code>    &lt;<u>Editor</u> <i>room</i>=<strong>"studio"</strong> /&gt;</code><b>6</b><code>  )</code><b>7</b><code>{'}'}</code></div></div></div><div className="editor-status"><span>⑂ main</span><span>2 collaborators</span></div></div><span className="cursor first">Akarsh</span><span className="cursor second">Guest</span></div>;
  return <div className="project-art builder-art" role="img" aria-label="Illustration of a generated travel landing page and its text prompt."><div className="art-lines"/><div className="web-window"><div className="web-bar"><i/><i/><i/><span>Website preview</span></div><div className="mini-site"><div className="mini-nav">Forma<span>Journal &nbsp; Places</span></div><div className="mini-title">Wander<br/><i>further.</i></div><div className="landscape"><i className="sun"/><i className="hill h1"/><i className="hill h2"/><i className="hill h3"/></div></div></div><div className="prompt"><span>✦</span> A travel journal for slow weekends<i/></div></div>;
}
