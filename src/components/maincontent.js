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
// Only this many posts are ever mounted in the DOM at once.
const WINDOW_SIZE = 5;
const DEFAULT_POST_HEIGHT = 500;

const initialMainContentState = props => ({
    response:{'results':[]},
    start:0,
    token:props.cookies.get('cred1')?props.cookies.get('cred1'):'d814c5fbcc4ad9441d392088fd81c12e225a82d9',
    credentials:{
      name:'',comment:''
    }
  });

class MainContent extends Component{
  

  componentWillUnmount() {
    document.removeEventListener('scroll', this.trackScrolling);
    window.cancelAnimationFrame(this.frame);
  }

  // ---- sliding window of WINDOW_SIZE posts -------------------------------
  heights = {};   // measured height of every post that has been rendered once

  heightOf = (post) => {
    const h = this.heights[post.id];
    if (h) return h;
    const known = Object.values(this.heights);
    return known.length ? known.reduce((x, y) => x + y, 0) / known.length : DEFAULT_POST_HEIGHT;
  }

  sumHeights = (results, from, to) => {
    let total = 0;
    for (let i = from; i < to; i++) total += this.heightOf(results[i]);
    return total;
  }

  measure = () => {
    document.querySelectorAll('#infinite .post-slot').forEach(el => {
      this.heights[el.dataset.id] = el.getBoundingClientRect().height;
    });
  }

  // Works out which post is at the top of the screen, then shows that post
  // and the 4 below it (5 in total). Posts that were scrolled past are removed.
  updateWindow = () => {
    const { results, next } = this.props.state.response;
    const total = results.length;
    const spacer = document.getElementById('posts-top-spacer');
    if (!total || !spacer) return;

    this.measure();

    let y = spacer.getBoundingClientRect().top;
    let anchor = total - 1;
    for (let i = 0; i < total; i++) {
      const h = this.heightOf(results[i]);
      if (y + h > 0) { anchor = i; break; }
      y += h;
    }

    const start = anchor;
    if (start !== (this.props.state.start || 0)) {
      this.props.setState({ start });
    }

    // Close to the end of what is loaded -> fetch the next page of 5.
    if (next && start + WINDOW_SIZE >= total) {
      this.next();
    }
  }

  trackScrolling = () => {
    if (this.ticking) return;
    this.ticking = true;
    this.frame = window.requestAnimationFrame(() => {
      this.ticking = false;
      this.updateWindow();
    });
  };

  // Remember where the first visible post is, so that swapping posts in/out
  // never makes the page jump.
  getSnapshotBeforeUpdate() {
    const slots = document.querySelectorAll('#infinite .post-slot');
    for (const el of slots) {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0) return { id: el.dataset.id, top: r.top };
    }
    return null;
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    this.measure();
    if (snapshot) {
      const el = document.querySelector('#infinite .post-slot[data-id="' + snapshot.id + '"]');
      if (el) {
        const delta = el.getBoundingClientRect().top - snapshot.top;
        if (Math.abs(delta) > 0.5) window.scrollBy(0, delta);
      }
    }
    if (prevProps.state.response.results.length !== this.props.state.response.results.length) {
      this.updateWindow();
    }
  }

  componentDidMount(){
    this.props.setState({ start: 0 });
    document.addEventListener('scroll', this.trackScrolling, { passive: true });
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

  next = (event) =>{
    if (this.loading) return;
    this.loading = true;
    
    api.getPublicPage(this.props.state.response.next)
    .then(resp => resp.json())
    .then(res => {
      if(res.next!=this.props.state.response.next){
      this.props.setState(
        prevState=>({
          response:{results:this.getUnique([...prevState.response.results,...res.results],'id'),next:res.next}
        })
      );}else{
        console.log('Same Next Page');
      }
    })
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error))
    .finally(() => {
      this.loading = false;
      const loader = document.getElementById('endloader');
      if (loader) loader.style.display = 'none';
    });
  }
 
  previous = (event) =>{
    api.getPublicPage(this.props.state.response.previous)
    .then(resp => resp.json())
    .then(res => this.props.setState({response:res}))
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
    window.scrollTo(0, 0);
  }
    render(){
        const results = this.props.state.response.results;
        const start = Math.max(0, Math.min(this.props.state.start || 0, results.length - 1));
        const visible = results.slice(start, start + WINDOW_SIZE);
        const topHeight = this.sumHeights(results, 0, start);
        const bottomHeight = this.sumHeights(results, start + WINDOW_SIZE, results.length);
        return(
          <Fragment>
           
          <div className="container">
          <div id="cmp" className="posts-page">
         
            
          <div className="infinite" onScroll={this.handleScroll} id="infinite">
          <h4 align="center">Full Content</h4>
          <div id="posts-top-spacer" style={{height:topHeight}}></div>
        
              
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
            <div id="posts-bottom-spacer" style={{height:bottomHeight}}></div>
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
