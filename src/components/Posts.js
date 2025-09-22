const Posts = () =>{
    return(
        <div className="posts-section">
            <div className="posts-text">
                <h4>Recent posts</h4>
                <p>View all</p>
            </div>
            <div className="posts-cards">
            <div className="posts-card">
                <h3>Making a design system from scratch</h3>
                <h6>12 Feb 2020 | Design, Pattern</h6>
                <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
            </div>
            <div className="posts-card">
                <h3>Creating pixel perfect icons in Figma</h3>
                <h6>12 Feb 2020 | Figma, Icon Design</h6>
                <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
            </div>
            </div>
        </div>
    )
}

export default Posts