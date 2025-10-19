 import React from "react";

class app extends React.Component{
  state={
    Person:{
      fullName: "Mouldi Yaakoubi",
      bio:"hello",
      imgSrc:"https://i.pinimg.com/736x/6f/a2/4e/6fa24e298a891a0d7f54ec50026b8c33.jpg",
      profession:"ai software developer",
    },
    shows: true,
    mountedTime:0,
  };
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((p) => ({
        mountedTime: p.mountedTime + 1,
      }));
    }, 1000);
  }
  componentWillUnmount(){
    clearInterval(this.interval);
  }
  toggleState=()=>{this.setState({shows:!this.state.shows})};
  render(){
    return(
      <div>
        { this.state.shows &&(
      <div style={{marginTop:"20px"}}>
        <h2>{this.state.Person.fullName}</h2>
        <h2>{this.state.Person.bio}</h2>
        <h2>{this.state.Person.profession}</h2>
        <img src={this.state.Person.imgSrc} alt="" />
      </div>)}
        <button onClick={this.toggleState}>Click me</button>
        <h3>Component mounted:{this.state.mountedTime}</h3>
      </div>
    )
  }
}
export default app;