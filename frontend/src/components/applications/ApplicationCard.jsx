
import { Link } from 'react-router-dom';
import './ApplicationCard.css';

const ApplicationCard = ({ application, detailsPath }) => {
    const applicant = application.applicantDetails || {};
    const jobTitle = application.job?.title || 'Job title unavailable';

    const applicantName =
        applicant.fullName ||
        application.applicant?.username ||
        'Unknown Applicant';

    const appliedDate = application.createdAt
        ? new Date(application.createdAt).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        })
        : 'Date unavailable';

    const status = application.status || 'Applied';
    const statusClass = status.toLowerCase().replace(/\s+/g, '-');

    return (
        <Link
            to={detailsPath || `/company-applicants/${application._id}`}
            className="application-card"
        >
            <div className="application-card-main">
                <div className="applicant-avatar">
                    {applicantName.charAt(0).toUpperCase()}
                </div>

                <div className="application-card-info">
                    <h3>{applicantName}</h3>

                    <p className="application-job-title">
                        {jobTitle}
                    </p>

                    <p className="application-date">
                        Applied on {appliedDate}
                    </p>
                </div>
            </div>

            <div className="application-card-right">
                <span className={`application-status status-${statusClass}`}>
                    {status}
                </span>

                <span className="application-card-link">
                    View Details <span aria-hidden="true">→</span>
                </span>
            </div>
        </Link>
    );
};

export default ApplicationCard;
