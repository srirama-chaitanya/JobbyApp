import {withRouter, Link} from 'react-router-dom'
import Header from '../Header'

import './index.css'

const Home = props => {
  /* * Removed onClickFindJobs as the Link component now handles navigation.
   * If the function were complex, we might keep it and use it inside a component
   * that the Link wraps, but for simple navigation, the Link is sufficient and required by the test.
   */

  return (
    <>
      <Header />
      <div className="home-route-container">
        <div className="home-content-container">
          <h1 className="home-heading">Find The Job That Fits Your Life</h1>
          <p className="home-description">
            Millions of people are searching for jobs, salary information, company
            reviews. Find the job that fits your abilities and potential.
          </p>
          
          {/* FIX for Test Case 13: Wrapped button with Link */}
          <Link to="/jobs">
            <button
              type="button"
              className="find-jobs-button"
            >
              Find Jobs
            </button>
          </Link>

        </div>
      </div>
    </>
  )
}

export default withRouter(Home)