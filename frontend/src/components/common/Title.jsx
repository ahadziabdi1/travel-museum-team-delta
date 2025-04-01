import React from 'react';
import PropTypes from 'prop-types';

const Title = ({ children, className = '' }) => {
  return <div className={`page-title fw-bold ${className}`}>{children}</div>;
};

Title.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default Title;
