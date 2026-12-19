import api, { BASE_URL } from '../api/api';
import connectState from '../redux/connectState';
import '../posts.css';
import ReactPlayer from 'react-player';
import ReactAudioPlayer from 'react-audio-player';
import ReactFileReader from 'react-file-reader';
import  React,{ Component, Fragment } from 'react';
import '../navigation.css';
import TopNavigation from './topnavigation';
import ReactDOM from 'react-dom';
import {withCookies} from 'react-cookie';
// The API returns 5 posts per page. Only the current page is ever rendered:
//   scroll to the bottom -> next page replaces it
//   scroll to the top    -> previous page replaces it

const initialMainContentState = props => ({
    response:{'results':[]},
    token:props.cookies.get('cred1')?props.cookies.get('cred1'):'d814c5fbcc4ad9441d392088fd81c12e225a82d9',
    credentials:{
      name:'',comment:''
    }
  });

class MainContent extends Component{
  

  componentWillUnmount() {
    if (this.observer) this.observer.disconnect();
  }

  loading = false;
  pendingScroll = null;   // 'top' | 'bottom' : where to put the reader after a page swap

  // Loads the page behind `url` and shows it in place of the current one.
  //   direction 'next'     -> reader lands at the top of the new page
  //   direction 'previous' -> reader lands at the bottom of the new page
  loadPage = (direction) => {
    const url = this.props.state.response[direction];
    if (!url || this.loading) return;
    this.loading = true;
    const loader = document.getElementById('endloader');
    if (loader) loader.style.display = 'block';

    let swapped = false;
    api.getPublicPage(url)
    .then(resp => resp.json())
    .then(res => {
      if (!res.results || !res.results.length) return;
      swapped = true;
      this.pendingScroll = direction === 'next' ? 'top' : 'bottom';
      this.props.setState({ response: res });
    })
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error))
    .finally(() => {
      // When a page was swapped in, componentDidUpdate releases the lock after scrolling.
      if (!swapped) this.loading = false;
      const l = document.getElementById('endloader');
      if (l) l.style.display = 'none';
    });
  }

  next = () => this.loadPage('next');
  previous = () => this.loadPage('previous');

  // Two invisible 1px markers, one above and one below the posts.
  // When one scrolls into view the matching page is requested.
  onSentinel = (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || this.loading) return;
      if (entry.target.id === 'posts-bottom-sentinel') this.next();
      if (entry.target.id === 'posts-top-sentinel') this.previous();
    });
  }

  // After the new page is on screen, park the reader so that the sentinel they
  // just crossed is *just* out of view. That avoids an instant reload and lets
  // them keep scrolling in the same direction (or back) to load the next/previous page.
  componentDidUpdate() {
    if (!this.pendingScroll) return;
    const where = this.pendingScroll;
    this.pendingScroll = null;

    const top = document.getElementById('posts-top-sentinel');
    const bottom = document.getElementById('posts-bottom-sentinel');
    if (where === 'top' && top) {
      window.scrollTo(0, top.getBoundingClientRect().top + window.pageYOffset + 2);
    }
    if (where === 'bottom' && bottom) {
      window.scrollTo(0, bottom.getBoundingClientRect().bottom + window.pageYOffset - window.innerHeight - 2);
    }
    // let the scroll settle before observing again
    window.requestAnimationFrame(() => { this.loading = false; });
  }

  componentDidMount(){
    this.observer = new IntersectionObserver(this.onSentinel);
    this.observer.observe(document.getElementById('posts-top-sentinel'));
    this.observer.observe(document.getElementById('posts-bottom-sentinel'));
    if(!this.props.match.params.type){

    api.getContentContent()
    .then(resp => resp.json())
    .then(res => this.props.setState({response:res}))
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
  }
  if(this.props.match.params.type>0){
    var type,id;
    if(this.props.match.params.type){
        type=this.props.match.params.type;
    }else{
      type=0;
    }
    if(this.props.match.params.type){
      type=this.props.match.params.id;
    }else{
      id=0;
    }

    api.getContentDetailedContent(this.props.match.params.type, this.props.match.params.id)
    .then(resp => resp.json())
    .then(res => this.props.setState({response:res}))
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
  }
  }

  inputChanged = event =>{
    let cred={...this.props.state.credentials};
      cred[event.target.name]=event.target.value;
      this.props.setState({credentials:cred});
  }

  comment=(post_id,what_to_do)=>{

    

    if(what_to_do=='submit_comment'){
      api.postContentComment(post_id, this.props.state.token, JSON.stringify({
          'comment':document.getElementById("lname"+post_id).value,
        }))
      .then(resp => resp.json())
      .then(res => {if(res.comment){document.getElementById('comment_comments_'+post_id).innerText=res.no_of_comments;alert("Comment : "+res.comment+" is added")};if(res.invalid_input_data){alert('invalid input data');console.log(res.invalid_input_data);}})
      .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));

    }

    if(what_to_do=='add_a_comment'){
      
      
      const element=<div class="modal-dialog45" id="myForm" style={{display:'inline-block',backgroundColor:'var(--theme-light)',width:"100%"}}>
<div class="container1">
<div class="row">
<button onClick={() => document.getElementById('myFormm'+post_id).style['display']='none'}>Close</button>
    </div>
  
  
  
    
    <div class="row">
      <div class="col-75">
        <input class="pass" type="text" id={"lname"+post_id} name={post_id} placeholder="Type Comment"  onChange={this.inputChanged}/>
      </div>
    </div>

    
    
  
   
    <div class="row">
      <button onClick={() => this.comment(post_id,'submit_comment')} class="buttonss">Add Comment</button>
    </div>
    
 
</div>
</div>;
ReactDOM.render(element, document.getElementById('myFormm'+post_id));
document.getElementById('myFormm'+post_id).style.display='block';
     
    }
    if(what_to_do=='show_comments'){
      
    api.getContentComment(post_id, this.props.state.token)
    .then(resp => resp.json())
    .then(res => {
      
      if(res.no_comments){

      const element=<div style={{display:'inline-block',backgroundColor:'var(--theme)'}} className="card">
        <button onClick={() => document.getElementById('myFormm'+post_id).style['display']='none'}>Close</button>
        <h1>{res.no_comments}</h1></div>;
  ReactDOM.render(element, document.getElementById('myFormm'+post_id));
  document.getElementById('myFormm'+post_id).style.display='block';
      }
      else{
      const element=<div style={{width:"100%",display:'inline-block',backgroundColor:'var(--theme)'}}>
      <button onClick={() => document.getElementById('myFormm'+post_id).style['display']='none'}>Close</button>
      <form action="/action_page.php" class="form-container11">
     <table style={{display:'inline-block',backgroundColor:'var(--theme-light)'}}>
     {res.comments.map(comment=>
     <div><tr><td width="60em"><img src={BASE_URL+comment.profile.image+'&Token='+this.props.state.token} height="80em" width="100em"/><tr><td>Username:&nbsp;{comment.profile.user.username}</td></tr><tr><td>Name:&nbsp;{comment.profile.user.first_name}&nbsp;{comment.profile.user.last_name}</td></tr></td></tr>
     <tr><td>Comment:&nbsp;{comment.comment}</td></tr><hr></hr></div>
     )}
     </table>
      </form>
  </div>;
 
  ReactDOM.render(element, document.getElementById('myFormm'+post_id));
  document.getElementById('myFormm'+post_id).style.display='block';
      }
  
    
    })
    // .then(res => this.state.response.results= [...this.state.response.results,...res.results])
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
  }
  

  
  }

  like = (id,no_of_likes)=>{
    
      api.postContentLike(id, this.props.state.token)
      .then(resp => resp.json())
      .then(res => {console.log(res);document.getElementById('like_likes_'+id).innerText=res.no_of_likes;if(res.record_liked_successfully) {document.getElementById('like_'+id).style['color']='red';}else{if(res.record_unliked_successfully){document.getElementById('like_'+id).style['color']='var(--theme)';document.getElementById('like_likes_'+id).innerText=res.no_of_likes;}else{alert('Problem in liking/unliking,First Confirm Your Email Address')}}})
      .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
    
}



is_liked = (id) =>{
  if(this.props.state.token){
  const classn='';
  api.getContentLike(id, this.props.state.token)
  .then(resp => resp.json())
  .then(res => {if(res.like=='exists' && this.props.state.token!='d814c5fbcc4ad9441d392088fd81c12e225a82d9'){document.getElementById('like_'+id).style['color']='red'};if(res.like=='doesnt_exist'){document.getElementById('like_'+id).style['color']='var(--theme)';}})
  .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
  }
} 

getUnique(arr, index) {

  const unique = arr
       .map(e => e[index])

       // store the keys of the unique objects
       .map((e, i, final) => final.indexOf(e) === i && i)

       // eliminate the dead keys & store unique objects
      .filter(e => arr[e]).map(e => arr[e]);      

   return unique;
}


  showLikes=(post_id)=>{

    if(this.props.state.token){
    api.putContentLike(post_id, this.props.state.token)
    .then(resp => resp.json())
    .then(res => {
      
      if(res.no_likes){

      const element=<div style={{display:'inline-block',backgroundColor:'var(--theme-light)'}}>
        <button onClick={() => document.getElementById('myFormm'+post_id).style['display']='none'}>Close</button>
        <h1>{res.no_likes}</h1></div>;
  ReactDOM.render(element, document.getElementById('myFormm'+post_id));
  document.getElementById('myFormm'+post_id).style.display='block';
      }
      else{
      const element=<div style={{display:'inline-block',backgroundColor:'var(--theme-light)'}}>
      <button onClick={() => document.getElementById('myFormm'+post_id).style['display']='none'}>Close</button>
      <form action="/action_page.php" class="form-container11">
     <table style={{display:'inline-block',backgroundColor:'var(--theme-light)'}}>
       <tbody>
     {res.map(like=>
     <tr><td><img src={BASE_URL+like.profile.image+'&Token='+this.props.state.token} height="50em" width="50em"/></td><tr><td>Username:&nbsp;{like.profile.user.username}</td></tr><tr><td>Name:&nbsp;{like.profile.user.first_name}&nbsp;{like.profile.user.last_name}</td></tr></tr>
     )}
     </tbody>
     </table>
      </form>
  </div>;
  ReactDOM.render(element, document.getElementById('myFormm'+post_id));
  document.getElementById('myFormm'+post_id).style.display='block';
      }
  
    
    })
    // .then(res => this.state.response.results= [...this.state.response.results,...res.results])
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
  }
  else{
    alert("Login is necessary to see likes");
  }

  
  }

    render(){
        const results = this.props.state.response.results;
        const visible = results;   // one page (5 posts) at a time
        return(
          <Fragment>
           
          <div className="container">
          <div id="cmp" className="posts-page">
         
            
          <div className="infinite" id="infinite">
          <h4 align="center">Full Content</h4>
          <div id="posts-top-sentinel" style={{height:1}}></div>
          <div style={{minHeight:'120vh'}}>
        
              
        {visible.map(post => {
              return (
            <div className="post-slot" key={post.id} data-id={post.id}>
            <div class="card">
              <div align="center" class="post">
                
              
              <table class="table table-bordered" border="10px">
              <tr>
                {post.category2 ? 
                <td><h4>Category :<a href={process.env.PUBLIC_URL+"/1/"+post.category2.category1.id}>{post.category2.category1.image?<img src={post.category2.category1.image+'&Token='+this.props.state.token} height="80" width="80"/>:''}{post.category2.category1.title} <i class="arrow right"></i></a><a href={process.env.PUBLIC_URL+"/2/"+post.category2.id}>{post.category2.image?<img src={post.category2.image+'&Token='+this.props.state.token} height="80" width="80"/>:''} {post.category2.title} <i class="arrow right"></i></a></h4></td>
              :<p></p>  
              }
                </tr>
                <tr>
                {post.category1 ? 
                <td><h4>Category :<a href={process.env.PUBLIC_URL+"/1/"+post.category1.id}>{post.category1.image?<img src={post.category1.image+'&Token='+this.props.state.token} height="80" width="80"/>:''}{post.category1.title} <i class="arrow right"></i> </a></h4></td>
              :<p></p>  
              }
                </tr>
                <tr>
              <th>{post.title}</th>
                </tr>
                <tr>
              <th>{post.description}</th>
                </tr>
                {post.text_content ? 
                <tr>
                <th>{'ll'}</th>
                </tr>
                :<p></p>
                }
               
                <tr>
                {post.image ? 
                <td><img src={post.image+'&Token='+this.props.state.token} class="responsive"/></td>
              :<p></p>  
              }
                </tr>
               
                
                <tr>
                {post.video ?
                <td>
                <div className='player-wrapper'>
                <ReactPlayer  className='react-player' controls muted url={post.video+'&Token='+this.props.state.token} width="100%" height='100%'/>
               
               </div>
                </td>
                :  <p></p> 
                }
                </tr>
                <tr>
                {post.audio ?
                <td>
                <ReactAudioPlayer
                  style={{width:'100%'}}
                  src={post.audio+'&Token='+this.props.state.token}
                  controls
                />
                </td>
                :  <p></p> 
              }
                </tr>

                {post.text_link ? 
                <tr>
                <th>{'ll'}</th>
                </tr>
                :<p></p>
                }
               
                <tr>
                {post.image_link ? 
                <td><img src={post.image_link} className="responsive"/></td>
              :<p></p>  
              }
                </tr>
                <tr>
                {post.gif_link ?
                <td><img src={post.gif_link} className="responsive"/></td>
              :  <p></p> 
              }
                </tr>
                
                <tr>
                {post.video_link ?
                <td>
                <div classNameName='player-wrapper'>
                <ReactPlayer  classNameName='react-player'  controls muted url={post.video_link} width="100%"/>
               
               </div>
                </td>
                :  <p></p> 
                }
                </tr>
                
              </table>
              {this.is_liked(post.id)}
              <table class="table table-bordered" border="10px">
              <tr width="25">
                <td width="25"><a  href={"#myFormm"+post.id} onClick={() => this.showLikes(post.id)}><span id={'like_likes_'+post.id}>{post.no_of_likes} </span>Likes</a>, <a  href={"#myFormm"+post.id} onClick={() => this.comment(post.id,'show_comments')}><span id={'comment_comments_'+post.id}>{post.no_of_comments} </span> Comments</a>,{post.no_of_shares} Shares</td>
               </tr>
               <tr width="25">
                <td width="25"><a  href={"#myFormm"+post.id} onClick={() => this.showLikes(post.id)}><span id={'like_likes_'+post.id}> </span>Show who Liked</a>,<a  href={"#myFormm"+post.id} onClick={() => this.comment(post.id,'show_comments')}>Show  Comments</a>,Show who Shared</td>
               </tr>
                </table>
                <table class="table actions">
              <tr width="25">
              <td width="33.3%"><i id={'like_'+post.id} className='fa fa-thumbs-up fa-4x'  onClick={this.props.state.token!='d814c5fbcc4ad9441d392088fd81c12e225a82d9'?()=>this.like(post.id,post.no_of_likes):()=>alert('Login Needed')}></i><span id={'liketext_'+post.id}></span></td><td width="33.3%"><i  class="fa fa-comment fa-4x" onClick={this.props.state.token!='d814c5fbcc4ad9441d392088fd81c12e225a82d9'?() => this.comment(post.id,'add_a_comment'):()=>alert('Login Needed')}></i></td><td width="33.3%"><i class="fa fa-share"></i></td>
              </tr>
                </table>
              </div>

              <div  className="model-dialog1" id={"myFormm"+post.id} style={{backgroundColor:'var(--theme-light)'}}>
              
                </div>


                            
           
            
            
            
                           
            </div>

            
            </div>

            
            )})}
            </div>
            <div id="posts-bottom-sentinel" style={{height:1}}></div>
            <div id="endloader" align="center" className="loader" style={{display:'none',height:'10vw',width:'10vw'}}></div>
              <br/><br/><br/><br/>
              <br/><br/><br/><br/>
              <br/><br/><br/><br/>
              <br/><br/><br/><br/>
              <br/><br/><br/><br/>
              <br/><br/><br/><br/>
              
            </div>
            
        
       
       </div> 
       </div>
       </Fragment>
       )
    }
}

export default withCookies(connectState('MainContent', initialMainContentState)(MainContent));
