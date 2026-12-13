import api from '../api/api';
import connectState from '../redux/connectState';
import '../posts.css';
import  React,{ Component, Fragment } from 'react';
import ReactDOM from 'react-dom';
import {withCookies} from 'react-cookie';
const initialChannelsState = props => ({
    response:{'results':[]},
    token:props.cookies.get('cred1'),
  });

class Channels extends Component{
  

  componentDidMount(){

    api.getPostsChannel_0(this.props.state.token)
    .then(resp => resp.json())
    .then(res => this.props.setState({response:res}))
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
  }



  next = (event) =>{
    
    api.getPage(this.props.state.response.next, this.props.state.token)
    .then(resp => resp.json())
    .then(res => this.props.setState({response:res}))
    // .then(res => this.state.response.results= [...this.state.response.results,...res.results])
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
    window.scrollTo(0, 0);
  }
 
  previous = (event) =>{
    api.getPage(this.props.state.response.previous, this.props.state.token)
    .then(resp => resp.json())
    .then(res => this.props.setState({response:res}))
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
    window.scrollTo(0, 0);
  }
    render(){
        return(
          <Fragment>
              <h4 align="center">All Channels</h4>
            
          <div id="cmp" class="container">
         
            
          <div className="infinite channels" id="infinite">
          <table>

<tr>{this.props.state.response.previous ?<td><button onClick={this.previous}>Previous Page</button></td>:<p></p>}{this.props.state.response.next ?<td><button onClick={this.next}>Next Page</button></td>:<p></p>}</tr>
  </table>
              
        {this.props.state.response.results.map(post => {
              return (
            
            <div class="card">
              <div align="center" class="post">
                
                
              <table class="table table-bordered" border="10px">
              {post.title?
                <tr>
              <td width="20%">{post.image?<img height="80" width="80" src={post.image+'&Token='+this.props.state.token}/>:<p>No channel image available</p>} </td><td><font size="3">Channel: {post.title}</font><tr><td>User: {post.user.username}</td></tr><tr><td>Name:&nbsp;{post.user.first_name}&nbsp;{post.user.last_name}</td></tr></td>
               </tr>:<p></p>
                  }
                  </table>
                  <div align="left">
                  <table>
                <tr>
              <th>Description:&nbsp;{post.description}</th>
                </tr>
              </table>
              </div>
             
              </div> 
              <br/>
              </div>
             
              )})}
            
            <table>

            <tr>{this.props.state.response.previous ?<td><button onClick={this.previous}>Previous Page</button></td>:<p></p>}{this.props.state.response.next ?<td><button onClick={this.next}>Next Page</button></td>:<p></p>}</tr>
            </table>
                <br/><br/><br/><br/>
              
            </div>
            
        
       
       </div> 
       </Fragment>
       )
    }
}

export default withCookies(connectState('Channels', initialChannelsState)(Channels));
