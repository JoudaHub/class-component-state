import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: "Jack Woe",
        bio: "🔹 Junior Developer I am an aspiring developer currently learning web development, with a focus on technologies like JavaScript and React. I enjoy building small projects to improve my skills and understand how real-world applications work. I am motivated, curious, and always eager to learn more",
        imgSrc: "https://st.depositphotos.com/2101611/3925/v/450/depositphotos_39258143-stock-illustration-businessman-avatar-profile-picture.jpg",
        profession: "Developer",
      },
      shows: false,
      timeSinceMount: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({
        timeSinceMount: this.state.timeSinceMount + 1,
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({
      shows: !this.state.shows,
    });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <button onClick={this.toggleShow}>
         Click here to {this.state.shows ? "Hide" : "Show"} Profile
        </button>

        <p>Last component mounted since : {this.state.timeSinceMount} seconds</p>

        {this.state.shows && (
          <div>
            <h2>{this.state.Person.fullName}</h2>
            <img
              src={this.state.Person.imgSrc}
              alt="profile"
              width="150"
            />
            <p>{this.state.Person.bio}</p>
            <h4>{this.state.Person.profession}</h4>
          </div>
        )}
      </div>
    );
  }
}

export default App;