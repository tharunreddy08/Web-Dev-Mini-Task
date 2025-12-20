const App=()=>{

  const MakeApiCall=async()=>{
    const url='https://gnews.io/api/v4/top-headlines';
    const response=await fetch(url);
    const body=await response.json();
    console.log(body);
  }
  return(
    <div>
      <h1>Fetching API</h1>
      <button onClick={MakeApiCall}>Make an api call</button>
    </div>
  )
}

export default App
