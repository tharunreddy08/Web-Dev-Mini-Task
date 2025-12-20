const App=()=>{

  const MakeApiCall=()=>{
    const url='https://worldnewsapi.com/cfcaa9d6389444919291c9abd47c4717';
    fetch(url);
  }
  return(
    <div>
      <h1>Fetching API</h1>
      <button onClick={MakeApiCall}>Make an api call</button>
    </div>
  )
}

export default App
