import './Navbar.css'
function Navbar() {
    return(
        <>
        <nav>
            <div className="right">
                <img src="https://edu.sqi.ng/wp-content/uploads/2019/01/co.jpg" alt="" />
                </div>

                <div className="left">
                    <li>About <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#2854C5"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg></li>
                    <li>Programmes <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#2854C5"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg></li>
                    <li>Admissions <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#2854C5"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg></li>
                    <li>E-Portal <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#2854C5"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg></li>
                    <li>SQI Scholarship</li>
                    <li>News</li>
                    <li>Contact</li>
                </div>
        </nav>

        </>
    )
}

export default Navbar
