<script lang="ts">
</script>

<!-- Footer -->
<footer>
	<div class="foot-top">
		<div class="foot-logo">
			<a href="/" class="foot-logo-wrap">
				<img
					src="/images/white-nav-logo.svg"
					class="foot-logo-img"
					alt="Enchen Creative Hub" />
			</a>
			<div class="foot-tag">Turnkey architectural &amp; interior design.<br />Nakasero, Kampala, Uganda.</div>
		</div>
		<div class="foot-services">
			<h2 class="foot-col-title">Services</h2>
			<ul class="foot-links">
				<li><a href="/services/#svc-01">Office Design and Branding</a></li>
				<li><a href="/services/#svc-02">Project Management</a></li>
				<li><a href="/services/#svc-03">3D Visualisation</a></li>
				<li><a href="/services/#svc-04">Commercial Spaces</a></li>
			</ul>
		</div>
		<div class="foot-company">
			<h2 class="foot-col-title">Company</h2>
			<ul class="foot-links">
				<li><a href="/about">About Us</a></li>
				<li><a href="/portfolio">Portfolio</a></li>
				<li><a href="/testimonials">Testimonials</a></li>
				<li><a href="/contact">Get in touch</a></li>
			</ul>
		</div>
	</div>
	<div class="foot-bottom">
		<div class="foot-copy">
			&copy; {new Date().getFullYear()} <span class="accent">Enchen Creative Hub</span>. All rights reserved.
		</div>
	</div>
</footer>

<style>
	footer {
		background: var(--black);
		border-top: 1px solid var(--white-20);
		padding: var(--space-22) var(--padding-global) var(--space-11);
	}
	.foot-top {
		display: grid;
		gap: var(--space-8);
		margin-bottom: var(--space-12);
	}
    @media (min-width: 640px) {
        .foot-top {
            grid-template-columns: 1fr 1fr;
        }
    }
    @media (min-width: 1024px) {
        .foot-top {
            grid-template-columns: 1fr 1fr 1fr;
            column-gap: var(--space-12);
        }
    }
	.foot-logo-wrap {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		margin-bottom: var(--space-4);
		text-decoration: none;
	}
	.foot-logo-img {
		height: var(--space-24);
		width: auto;
		object-fit: contain;
		display: block;
	}
	.foot-tag {
		font-size: var(--text-md);
		line-height: 1.7;
		color: var(--white-60);
		margin-bottom: var(--space-7);
	}

	.foot-col-title {
		font-size: var(--text-base);
		font-weight: 500;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--white-60);
		margin-bottom: var(--space-5);
	}
	.foot-links {
		list-style: none;
		display: grid;
        grid-template-columns: 1fr 1fr;
		flex-direction: column;
		gap: var(--space-3);
	}
	.foot-links a {
		font-size: var(--text-md);
		color: var(--white-80);
		text-decoration: underline;
		text-decoration-color: transparent;
		text-underline-offset: 4px;
		transition: color 0.2s, text-decoration-color 0.2s;

        &:hover {
            color: var(--white);
            text-decoration-color: var(--accent);
        }
	}
	.foot-bottom {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: var(--space-3) var(--space-8);
		padding-top: var(--space-9);
		border-top: 1px solid var(--white-20);
	}
	.foot-copy {
		font-size: var(--text-base);
		color: var(--white-60);
	}
</style>
