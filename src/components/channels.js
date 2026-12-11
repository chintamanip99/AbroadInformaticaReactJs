import '../posts.css';
import  React,{ Component, Fragment } from 'react';
import ReactDOM from 'react-dom';
import {withCookies} from 'react-cookie';
import {connect} from 'react-redux';
import {fetchChannels} from '../redux/channels';
class Channels extends Component{
  componentDidMount(){
    this.load();
  }

  load = (url) => {
    this.props.fetchChannels(this.props.cookies.get('cred1'), url);
  }

  next = () =>{
    this.load(this.props.response.next);
    window.scrollTo(0, 0);
  }

  previous = () =>{
    this.load(this.props.response.previous);
    window.scrollTo(0, 0);
  }
    render(){
        return(
          <Fragment>
              <h4 align="center">All Channels</h4>
              {this.props.loading && <p align="center">Loading...</p>}
              {this.props.error && <p align="center">{this.props.error}</p>}
            
          <div id="cmp" class="container">
         
            
          <div className="infinite"  id="infinite">
          <table>

<tr>{this.props.response.previous ?<td><button onClick={this.previous}>Previous Page</button></td>:<p></p>}{this.props.response.next ?<td><button onClick={this.next}>Next Page</button></td>:<p></p>}</tr>
  </table>
              
        {this.props.response.results.map(post => {
              return (
            
            <div class="card">
              <div align="center" class="post">
                
                
              <table class="table table-bordered" border="10px">
              {post.title?
                <tr>
              <td width="20%">{post.image?<img height="80" width="80" src={post.image+'&Token='+this.props.cookies.get('cred1')}/>:<p>No channel image available</p>} </td><td><font size="3">Channel: {post.title}</font><tr><td>User: {post.user.username}</td></tr><tr><td>Name:&nbsp;{post.user.first_name}&nbsp;{post.user.last_name}</td></tr></td>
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

            <tr>{this.props.response.previous ?<td><button onClick={this.previous}>Previous Page</button></td>:<p></p>}{this.props.response.next ?<td><button onClick={this.next}>Next Page</button></td>:<p></p>}</tr>
            </table>
                <br/><br/><br/><br/>
              
            </div>
            
        
       
       </div> 
       </Fragment>
       )
    }
}

const mapStateToProps = state => state.channels;

export default connect(mapStateToProps, { fetchChannels })(withCookies(Channels));
