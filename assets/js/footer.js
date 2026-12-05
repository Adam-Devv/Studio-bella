// assets/js/footer.js (REPLACE entire file content)

(function() {
    // Determine base path: '../' if in landing_pages or blogs, '' otherwise
    var currentPath = window.location.pathname;
    var basePath = (currentPath.includes('/landing/') || currentPath.includes('/blogs/')) ? '../' : '';

    // Generate the HTML using the basePath
    var footerHTML = `
    <section id="footer">
        <div class="inner">
            <div class="row">
                <div class="6u 12u$(xsmall)">
                    <h4>Additional Links</h4>
                    <ul>
                        <li><a href="${basePath}booking.html">Book Appointment</a></li>
                        <li><a href="${basePath}consultation.html">Book Free Consultation</a></li>
                        <li><a href="${basePath}giftcertificates.html">Gift Certificates</a></li>
                        <li><a href="${basePath}specials.html">Specials & Offers</a></li>
                        <li><a href="${basePath}blog.html">Blog</a></li>
                        <li><a href="${basePath}faq.html">FAQ</a></li>
                        <li><a href="https://www.google.com/maps/dir/?api=1&amp;destination=Studio%20Bella%20Permanent%20Makeup%2C%206611%20River%20Place%20Blvd%20Suite%20101%2C%20Austin%2C%20TX%2078730&amp;destination_place_id=ChIJjX2-Qrg0W4YRmtMn0KZmkoE" target="_blank" rel="noopener">Get Directions</a></li>
                         <li><a href="${basePath}privacy-policy.html">Privacy Policy</a></li> <!-- Assuming you might create this -->
                         <li><a href="${basePath}terms-of-service.html">Terms of Service</a></li> <!-- Assuming you might create this -->
                    </ul>
                    <h4>Follow Us On Social Media</h4>
                    <ul class="icons">
                        <li><a href="https://www.facebook.com/studiobellaspa/" class="icon fa fa-facebook" style ="padding-right:10px;" target="_blank"></a></li>
                        <li><a href="https://www.instagram.com/studio.bella.spa.atx/?hl=en" class="icon fa fa-instagram" target="_blank"></a></li>
                    </ul>
                </div>
                <div class="6u$ 12u$(xsmall)">
                    <h4>Contact</h4>
                    <ul style="color:white; list-style: none; padding-left: 0;">
                        <li><i class="fa fa-map-marker" aria-hidden="true" style="margin-right: 8px;"></i> <a href="https://www.google.com/maps/dir/?api=1&amp;destination=Studio%20Bella%20Permanent%20Makeup%2C%206611%20River%20Place%20Blvd%20Suite%20101%2C%20Austin%2C%20TX%2078730&amp;destination_place_id=ChIJjX2-Qrg0W4YRmtMn0KZmkoE" target="_blank" rel="noopener">6611 River Place Blvd, Suite 101<br><span style="padding-left: 20px;">Austin, TX 78730</span><br><span style="padding-left: 20px;">Riverplace Medical Towers</span></a><br><span style="padding-left: 20px; font-size: 0.85em; opacity: 0.8; display: inline-block;">We moved from Jester Blvd in 2024.<br>Taking Uber or Lyft? Enter our street address, not our name.</span></li>
                        <li style="margin-top: 1em;"><i class="fa fa-phone" aria-hidden="true" style="margin-right: 8px;"></i> <a href="tel://15129668542">512 966 8542</a></li>
                        <li style="margin-top: 1em;"><i class="fa fa-envelope" aria-hidden="true" style="margin-right: 8px;"></i> <a href="mailto:studiobellaspaaustin@gmail.com">StudioBellaSpaAustin@gmail.com</a></li>
                    </ul>
                    <!-- Begin Mailchimp Signup Form -->
                    <div id="mc_embed_signup" style="margin-top: 2em;">
                        <form action="https://studio-bella.us20.list-manage.com/subscribe/post?u=eb9102a6f041c56e986db8d4b&id=b116ecd2de" method="post" id="mc-embedded-subscribe-form" name="mc-embedded-subscribe-form" class="validate" target="_blank" novalidate>
                            <div id="mc_embed_signup_scroll">
                                <label for="mce-EMAIL" style="color:white;">Subscribe to our Newsletter for Updates and Specials!</label>
                                <input type="email" value="" name="EMAIL" class="email" id="mce-EMAIL" placeholder="email address" required style="margin-bottom: 1em;">
                                <!-- real people should not fill this in and expect good things - do not remove this or risk form bot signups-->
                                <div style="position: absolute; left: -5000px;" aria-hidden="true"><input type="text" name="b_eb9102a6f041c56e986db8d4b_b116ecd2de" tabindex="-1" value=""></div>
                                <div class="clear"><input type="submit" value="Subscribe" name="subscribe" id="mc-embedded-subscribe" class="button special alt fit"></div>
                            </div>
                            <script type="text/javascript">
                              if (document.getElementById('mc-embedded-subscribe')) {
                                document.getElementById('mc-embedded-subscribe').addEventListener('click', function() {
                                  if (typeof fbq === 'function') {
                                    fbq('track', 'Subscribe');
                                  }
                                }, false);
                              }
                            </script>
                        </form>
                    </div>
                    <!--End mailchimp newsletter signup-->
                </div>
            </div>
            <div class="copyright" style="margin-top: 3em;">© Copyright Studio Bella ©${new Date().getFullYear()} All rights reserved. </div>
        </div>
    </section>
    `;

    // Write the HTML to the document
    document.write(footerHTML);
})();