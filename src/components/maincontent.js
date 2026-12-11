import '../posts.css';
import ReactPlayer from 'react-player';
import ReactAudioPlayer from 'react-audio-player';
import ReactFileReader from 'react-file-reader';
import  React,{ Component, Fragment } from 'react';
import '../navigation.css';
import TopNavigation from './topnavigation';
import ReactDOM from 'react-dom';
import {withCookies} from 'react-cookie';
class MainContent extends Component{
  state={
    response:{'results':[]},
    token:this.props.cookies.get('cred1')?this.props.cookies.get('cred1'):'d814c5fbcc4ad9441d392088fd81c12e225a82d9',
    credentials:{
      name:'',comment:''
    }
  }

  isBottom(el) {
    return el.getBoundingClientRect().bottom <= window.innerHeight;
  }
  
  trackScrolling = () => {
    const wrappedElement = document.getElementById('infinite');
    if (this.isBottom(wrappedElement)) {
      // console.log('header bottom reached');
      // document.removeEventListener('scroll', this.trackScrolling);
      if(this.state.response.next){
      this.next();}
    }
  };

  componentDidMount(){
    document.addEventListener('scroll', this.trackScrolling);
    if(!this.props.match.params.type){

    fetch('https://patilcm.pythonanywhere.com'+'/content/content',{
			method:'GET',
			headers:{
			}
    })
    .then(resp => resp.json())
    .then(res => this.setState({response:res}))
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

    fetch('https://patilcm.pythonanywhere.com'+'/content/detailed_content/'+this.props.match.params.type+"/"+this.props.match.params.id,{
			method:'GET',
			headers:{
			}
    })
    .then(resp => resp.json())
    .then(res => this.setState({response:res}))
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
  }
  }

  inputChanged = event =>{
    let cred=this.state.credentials;
      cred[event.target.name]=event.target.value;
      this.setState({credentials:cred});
  }

  comment=(post_id,what_to_do)=>{

    

    if(what_to_do=='submit_comment'){
      fetch('https://patilcm.pythonanywhere.com'+'/content/comment/'+post_id,{
        method:'POST',
        headers:{
          'Content-Type':'application/json',
          'Authorization':`Token ${this.state.token}`
        },
        body:JSON.stringify({
          'comment':document.getElementById("lname"+post_id).value,
        })

      })
      .then(resp => resp.json())
      .then(res => {if(res.comment){document.getElementById('comment_comments_'+post_id).innerText=res.no_of_comments;alert("Comment : "+res.comment+" is added")};if(res.invalid_input_data){alert('invalid input data');console.log(res.invalid_input_data);}})
      .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));

    }

    if(what_to_do=='add_a_comment'){
      
      
      const element=<div class="modal-dialog45" id="myForm" style={{display:'inline-block',backgroundColor:'#eee',width:"100%"}}>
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
      
    fetch("https://patilcm.pythonanywhere.com"+'/content/comment/'+post_id,{
			method:'GET',
			headers:{
				'Authorization':'Token '+this.state.token
			}
    })
    .then(resp => resp.json())
    .then(res => {
      
      if(res.no_comments){

      const element=<div style={{display:'inline-block',backgroundColor:'#4E758D'}} className="card">
        <button onClick={() => document.getElementById('myFormm'+post_id).style['display']='none'}>Close</button>
        <h1>{res.no_comments}</h1></div>;
  ReactDOM.render(element, document.getElementById('myFormm'+post_id));
  document.getElementById('myFormm'+post_id).style.display='block';
      }
      else{
      const element=<div style={{width:"100%",display:'inline-block',backgroundColor:'#4E758D'}}>
      <button onClick={() => document.getElementById('myFormm'+post_id).style['display']='none'}>Close</button>
      <form action="/action_page.php" class="form-container11">
     <table style={{display:'inline-block',backgroundColor:'#eee'}}>
     {res.comments.map(comment=>
     <div><tr><td width="60em"><img src={"https://patilcm.pythonanywhere.com"+comment.profile.image+'&Token='+this.state.token} height="80em" width="100em"/><tr><td>Username:&nbsp;{comment.profile.user.username}</td></tr><tr><td>Name:&nbsp;{comment.profile.user.first_name}&nbsp;{comment.profile.user.last_name}</td></tr></td></tr>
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
    
      fetch("https://patilcm.pythonanywhere.com"+'/content/like/'+id,{
        method:'POST',
        headers:{
          'Content-Type':'application/json',
          'Authorization':`Token ${this.state.token}`
        }
      })
      .then(resp => resp.json())
      .then(res => {console.log(res);document.getElementById('like_likes_'+id).innerText=res.no_of_likes;if(res.record_liked_successfully) {document.getElementById('like_'+id).style['color']='#00008B';}else{if(res.record_unliked_successfully){document.getElementById('like_'+id).style['color']='';document.getElementById('like_likes_'+id).innerText=res.no_of_likes;}else{alert('Problem in liking/unliking,First Confirm Your Email Address')}}})
      .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
    
}



is_liked = (id) =>{
  if(this.state.token){
  const classn='';
  fetch("https://patilcm.pythonanywhere.com"+'/content/like/'+id,{
    method:'GET',
    headers:{
      'Content-Type':'application/json',
      'Authorization':'Token '+this.state.token
    }
  })
  .then(resp => resp.json())
  .then(res => {if(res.like=='exists' && this.state.token!='d814c5fbcc4ad9441d392088fd81c12e225a82d9'){document.getElementById('like_'+id).style['color']='#00008B'};if(res.like=='doesnt_exist'){document.getElementById('like_'+id).style['color']='';}})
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

    if(this.state.token){
    fetch("https://patilcm.pythonanywhere.com"+'/content/like/'+post_id,{
			method:'PUT',
			headers:{
				'Authorization':'Token '+this.state.token
			}
    })
    .then(resp => resp.json())
    .then(res => {
      
      if(res.no_likes){

      const element=<div style={{display:'inline-block',backgroundColor:'#eee'}}>
        <button onClick={() => document.getElementById('myFormm'+post_id).style['display']='none'}>Close</button>
        <h1>{res.no_likes}</h1></div>;
  ReactDOM.render(element, document.getElementById('myFormm'+post_id));
  document.getElementById('myFormm'+post_id).style.display='block';
      }
      else{
      const element=<div style={{display:'inline-block',backgroundColor:'#eee'}}>
      <button onClick={() => document.getElementById('myFormm'+post_id).style['display']='none'}>Close</button>
      <form action="/action_page.php" class="form-container11">
     <table style={{display:'inline-block',backgroundColor:'#eee'}}>
       <tbody>
     {res.map(like=>
     <tr><td><img src={"https://patilcm.pythonanywhere.com"+like.profile.image+'&Token='+this.state.token} height="50em" width="50em"/></td><tr><td>Username:&nbsp;{like.profile.user.username}</td></tr><tr><td>Name:&nbsp;{like.profile.user.first_name}&nbsp;{like.profile.user.last_name}</td></tr></tr>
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
    
    fetch(this.state.response.next,{
			method:'GET',
			headers:{
			}
    })
    .then(resp => resp.json())
    .then(res => {
      if(res.next!=this.state.response.next){
      this.setState(
        prevState=>({
          response:{results:[...prevState.response.results,...res.results],next:res.next}
        })
      );}else{
        console.log('Same Next Page');
      }
    })
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
  }
 
  previous = (event) =>{
    fetch(this.state.response.previous,{
			method:'GET',
			headers:{
			}
    })
    .then(resp => resp.json())
    .then(res => this.setState({response:res}))
    .catch(error => console.log("errorrrrrrrrrrrrrrrrrrrrr:::"+error));
    window.scrollTo(0, 0);
  }
    render(){
        return(
          <Fragment>
           
          <div id="cmp" class="container">
         
            
          <div className="infinite" onScroll={this.handleScroll} id="infinite">
          
        
              
        {[...this.state.response.results].sort((a,b)=>b.id-a.id).map(post => {
              return (
            
            <div className="card" key={post.id}>
  {(()=>{
    const t='&Token='+this.state.token, base=process.env.PUBLIC_URL;
    const sub=post.category2, top=sub?sub.category1:post.category1;
    return (
      <div className="fb-head">
        <img className="fb-avatar" alt="" src={top&&top.image?top.image+t:base+'/informatica.JPG'}/>
        <div>
          {top?<a href={base+"/1/"+top.id}>{top.title}</a>:<b>Abroad-Informatica</b>}
          {sub?<span> › <a href={base+"/2/"+sub.id}>{sub.title}</a></span>:null}
        </div>
      </div>
    );
  })()}
  <div className="fb-body"><b>{post.title}</b><br/>{post.description}</div>
  {post.image?<img className="fb-media" alt="" src={post.image+'&Token='+this.state.token}/>:null}
  {post.image_link?<img className="fb-media" alt="" src={post.image_link}/>:null}
  {post.gif_link?<img className="fb-media" alt="" src={post.gif_link}/>:null}
  {post.video?<ReactPlayer controls muted url={post.video+'&Token='+this.state.token} width="100%"/>:null}
  {post.video_link?<ReactPlayer controls muted url={post.video_link} width="100%"/>:null}
  {post.audio?<ReactAudioPlayer controls style={{width:'100%'}} src={post.audio+'&Token='+this.state.token}/>:null}
  {this.is_liked(post.id)}
  <div className="fb-counts">
    <a onClick={()=>this.showLikes(post.id)}><i className="fa fa-thumbs-up"></i> <span id={'like_likes_'+post.id}>{post.no_of_likes}</span></a>
    <div>
      <a onClick={()=>this.comment(post.id,'show_comments')}><span id={'comment_comments_'+post.id}>{post.no_of_comments}</span> comments</a>
      <span>{post.no_of_shares} shares</span>
    </div>
  </div>
  <div className="fb-bar">
    <button id={'like_'+post.id} onClick={this.state.token!='d814c5fbcc4ad9441d392088fd81c12e225a82d9'?()=>this.like(post.id,post.no_of_likes):()=>alert('Login Needed')}><i className="fa fa-thumbs-up"></i> Like</button>
    <button onClick={this.state.token!='d814c5fbcc4ad9441d392088fd81c12e225a82d9'?()=>this.comment(post.id,'add_a_comment'):()=>alert('Login Needed')}><i className="fa fa-comment"></i> Comment</button>
    <button><i className="fa fa-share"></i> Share</button>
  </div>
  <div id={"myFormm"+post.id}></div>
</div>
            )})}

            <table>

            <tr>{this.state.response.previous ?<td><button onClick={this.previous}>Previous Page</button></td>:<p></p>}{this.state.response.next ?<td><button onClick={this.next}>Next Page</button></td>:<p></p>}</tr>
              </table>
              <br/><br/><br/><br/>
              <br/><br/><br/><br/>
              <br/><br/><br/><br/>
              <br/><br/><br/><br/>
              <br/><br/><br/><br/>
              <br/><br/><br/><br/>
              
            </div>
            
        
       
       </div> 
       </Fragment>
       )
    }
}

export default withCookies(MainContent);
