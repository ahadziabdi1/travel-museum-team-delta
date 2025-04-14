import React from "react";
import ContactForm from '../../components/ContactForm';
import styles from '../styles/ContactForm.module.css';

function ContactPage() {
    return (
        <div className={styles.contactPage}>
            <ContactForm />
        </div>
    );
}

export default ContactPage;