import React, { useState } from "react";
import { subscribeNewsletter } from "../Services/api";

const Newsletter = () => {
	const [email, setEmail] = useState("");

	const subscribe = async (e) => {
		e.preventDefault();
		try {
			await subscribeNewsletter({ email });
			alert(`Subscribed ${email}`);
			setEmail("");
		} catch (error) {
			console.error("Error subscribing:", error);
			alert("Error subscribing to newsletter");
		}
	};

	return (
		<form onSubmit={subscribe} style={{ display: "flex", gap: 8, maxWidth: 420 }}>
			<input type="email" placeholder="Your email" value={email} onChange={e => setEmail(e.target.value)} style={{ flex: 1, padding: 8 }} required />
			<button type="submit" style={{ padding: "8px 12px" }}>Subscribe</button>
		</form>
	);
};

export default Newsletter;
