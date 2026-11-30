---
title: Johannes B. Thalhammer
permalink: /
---

<script src="/assets/js/theme.js?v={{ site.time | date: '%s' }}"></script>

<link rel="stylesheet" href="/assets/css/theme.css?v={{ site.time | date: '%s' }}">
<link rel="stylesheet" href="/assets/css/home.css?v={{ site.time | date: '%s' }}">
<script src="/assets/js/compare-slider.js?v={{ site.time | date: '%s' }}" defer></script>
<script src="/assets/js/hover-swap.js?v={{ site.time | date: '%s' }}" defer></script>

<div class="page">

  <button class="theme-toggle" type="button" aria-label="Toggle light/dark mode">
    <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
    <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
  </button>

  <!-- ══════════ Intro ══════════ -->
  <div class="intro">
    <div class="intro-text">
      <h1 class="name">Johannes B. Thalhammer</h1>
      <p>I am a doctoral candidate at the Chair of Biomedical Physics at the Technical University of Munich (TUM) and the Klinikum Rechts der Isar.</p>
      <p>My research focuses on deep learning for medical X-ray imaging, in particular on reducing radiation dose in computed tomography: artifact reduction for sparse-view CT and self-supervised denoising for low-dose phase-contrast CT.</p>
      <p class="intro-links">
        <a href="mailto:johannes.thalhammer@tum.de">Email</a><span class="sep">/</span><a href="https://www.linkedin.com/in/johannes-thalhammer-72657922b" target="_blank" rel="noopener">LinkedIn</a><span class="sep">/</span><a href="https://github.com/J-3TO" target="_blank" rel="noopener">GitHub</a>
      </p>
    </div>
    <img class="portrait" src="/prof_pic.jpeg" alt="Portrait of Johannes B. Thalhammer">
  </div>

  <!-- ══════════ Research ══════════ -->
  <h2 class="section-title">Research</h2>
  <h3 class="subsection-title">First-author publications</h3>

  <!-- Vertical comparison slider: the raw image (with the detector gap) is the
       "compare-top" image and shows above the divider, so the gap stripe stops at
       the line; dragging the divider up reveals more of the interpolated fill. -->
  <div class="pub">
    <div class="pub-thumb compare vertical">
      <img src="/images/thumbs/detectorGAP_interpol.png" alt="Crop of an X-ray image with the detector gap filled in by the network" draggable="false">
      <img class="compare-top" src="/images/thumbs/detectorGAP_raw.png" alt="The same crop before interpolation, with a blank vertical detector gap" draggable="false">
      <span class="compare-label right top">Raw</span>
      <span class="compare-label right">Interpolated</span>
      <span class="compare-handle"><span class="compare-knob"><svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span></span>
      <input class="compare-range" type="range" min="0" max="100" value="50" aria-orientation="vertical" aria-label="Slide to compare the raw image with the gap-interpolated image">
    </div>
    <div>
      <a class="pub-title" href="https://arxiv.org/abs/2611.15614" target="_blank" rel="noopener">Learning-Based Interpolation of Detector Gaps in Photon-Counting X-ray Imaging</a>
      <p class="pub-authors"><span class="me">Johannes B. Thalhammer</span>, Patrick Ilg, Tina Dorosti, Sebastian Peterhansl, Theresa Hiu, Daniel Frey, Zijin Huang, Florian Schaff, Daniela Pfeiffer, Franz Pfeiffer</p>
      <p class="pub-venue"><em>arXiv preprint</em>, 2026</p>
      <p class="pub-links"><a href="https://arxiv.org/abs/2611.15614" target="_blank" rel="noopener">arXiv</a><span class="sep">/</span><a href="https://github.com/J-3TO/detectorGapRemoval_Pix2Pix" target="_blank" rel="noopener">code</a></p>
      <p class="pub-tldr">Generative models (WGAN-GP and Pix2Pix) fill the gaps between photon-counting detector tiles, changing only the gap pixels while keeping their intensity statistics realistic. Pix2Pix gives the most natural fills.</p>
    </div>
  </div>

  <!-- Paper with a before/after comparison slider as thumbnail.
       Images are the Neighbor2Inverse (ours) and Low dose (15ms) panels of the
       first comparison figure on the demo page (SliceDenoisingCompMethods_updated/image_1).
       The "compare-top" image is shown left of the divider. -->
  <div class="pub">
    <div class="pub-thumb compare">
      <img src="/images/thumbs/neighbor2inverse_lowdose.png" alt="Low-dose (15 ms) CT slice before denoising" draggable="false">
      <img class="compare-top" src="/images/thumbs/neighbor2inverse.png" alt="The same slice denoised with Neighbor2Inverse" draggable="false">
      <span class="compare-label left">Denoised</span>
      <span class="compare-label right">Low dose</span>
      <span class="compare-handle"><span class="compare-knob"><svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span></span>
      <input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Slide to compare the denoised result with the low-dose input">
    </div>
    <div>
      <a class="pub-title" href="/Neighbor2Inverse/">Neighbor2Inverse: Self-Supervised Denoising for Low-Dose ROI Phase Contrast CT</a>
      <p class="pub-authors"><span class="me">Johannes B. Thalhammer</span>, Lorenzo D'Amico, Lucy Costello, Sebastian Peterhansl, Daniel Frey, Tina Dorosti, Florian Schaff, Jannis Ahlers, Ronan Smith, Marcus Kitchen, Franz Pfeiffer, Martin Donnelley, Daniela Pfeiffer, Kaye S. Morgan</p>
      <p class="pub-venue"><em>Under submission</em></p>
      <p class="pub-links"><a href="/Neighbor2Inverse/">project page</a><span class="sep">/</span><a href="https://arxiv.org/abs/2605.01075" target="_blank" rel="noopener">arXiv</a><span class="sep">/</span><a href="https://github.com/J-3TO/Neighbor2Inverse" target="_blank" rel="noopener">code</a></p>
      <p class="pub-tldr">Each noisy projection is split into two subsampled copies with independent noise. Both are reconstructed, and a denoiser is trained on the resulting slice pairs, with no high-dose reference scans required.</p>
    </div>
  </div>

  <div class="pub">
    <div class="pub-thumb swap" tabindex="0" role="img" aria-label="Chest CT slice with the heatmap of a pulmonary embolism classifier trained on synthetic data; on hover, the heatmap of the same classifier trained on real data">
      <img src="/images/thumbs/DataAnon_trained_synth.png" alt="Chest CT slice with the heatmap of a classifier trained on synthetic data">
      <img class="swap-top" src="/images/thumbs/DataAnon_trained_on_real.png" alt="The same slice with the heatmap of a classifier trained on real data">
      <span class="swap-hint" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4.04 4.69a.5.5 0 0 1 .65-.65l16 6.5a.5.5 0 0 1-.06.95l-6.13 1.58a2 2 0 0 0-1.43 1.43l-1.58 6.13a.5.5 0 0 1-.95.06z"/></svg><span><span class="hint-hover">Hover</span><span class="hint-tap">Tap</span><span class="hint-more"> to compare</span></span></span>
    </div>
    <div>
      <a class="pub-title" href="https://arxiv.org/abs/2611.33234" target="_blank" rel="noopener">Diagnostically Meaningful, Privacy-aware Synthetic Chest CT via Class-Conditional Latent Sampling in Diffusion Autoencoders</a>
      <p class="pub-authors"><span class="me">Johannes B. Thalhammer</span>, Kacper Ogórek, Tina Dorosti, Sebastian Peterhansl, Daniel Frey, Zijin Huang, Theresa Hiu, Tobias Lasser, Daniela Pfeiffer, Franz Pfeiffer, Florian Schaff</p>
      <p class="pub-venue"><em>Under submission</em></p>
      <p class="pub-links"><a href="https://arxiv.org/abs/2611.33234" target="_blank" rel="noopener">arXiv</a></p>
      <p class="pub-tldr">A diffusion autoencoder generates synthetic chest CTs with and without pulmonary embolism, rejecting samples that lie too close to training images in latent space. Classifiers trained only on the synthetic images nearly match those trained on real data (AUC 0.862 vs. 0.872).</p>
    </div>
  </div>

  <!-- Hover-swap thumbnail with wide images: "letterbox" shows the whole image on
       black instead of cropping it to a square (that would cut off the zoom insets). -->
  <div class="pub">
    <div class="pub-thumb swap letterbox" tabindex="0" role="img" aria-label="Undersampled cone-beam CT slice full of streak artifacts; on hover, the same slice after artifact reduction with the hybrid 2D-3D CNN">
      <img src="/images/thumbs/hybrid_raw.png" alt="Undersampled cone-beam CT slice full of streak artifacts">
      <img class="swap-top" src="/images/thumbs/hybrid_denoised.png" alt="The same slice after artifact reduction with the hybrid 2D-3D CNN">
      <span class="swap-hint" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4.04 4.69a.5.5 0 0 1 .65-.65l16 6.5a.5.5 0 0 1-.06.95l-6.13 1.58a2 2 0 0 0-1.43 1.43l-1.58 6.13a.5.5 0 0 1-.95.06z"/></svg><span><span class="hint-hover">Hover</span><span class="hint-tap">Tap</span><span class="hint-more"> for 2D-3D CNN</span></span></span>
    </div>
    <div>
      <a class="pub-title" href="https://arxiv.org/abs/2602.08727" target="_blank" rel="noopener">Artifact Reduction in Undersampled 3D Cone-Beam CTs using a Hybrid 2D-3D CNN Framework</a>
      <p class="pub-authors"><span class="me">Johannes Thalhammer</span>, Tina Dorosti, Sebastian Peterhansl, Daniela Pfeiffer, Franz Pfeiffer, Florian Schaff</p>
      <p class="pub-venue"><em>arXiv preprint</em>, 2026</p>
      <p class="pub-links"><a href="https://arxiv.org/abs/2602.08727" target="_blank" rel="noopener">arXiv</a><span class="sep">/</span><a href="https://github.com/J-3TO/2D-3DCNN_sparseview" target="_blank" rel="noopener">code</a></p>
      <p class="pub-tldr">A 2D U-Net extracts per-slice features and a 3D decoder fuses them across the volume, giving slice-consistent artifact reduction at manageable computational cost.</p>
    </div>
  </div>

  <!-- Paper with a hover-swap thumbnail: shows the first image, and fades to the
       "swap-top" image on hover (or keyboard focus / tap on touch screens). -->
  <div class="pub">
    <div class="pub-thumb swap" tabindex="0" role="img" aria-label="Sparse-view CT slice reconstructed from 16 views, full of streak artifacts; on hover, the same slice after U-Net artifact reduction">
      <img src="/images/thumbs/MRI_PE_raw_sparse.png" alt="Sparse-view CT slice reconstructed from 16 views, full of streak artifacts">
      <img class="swap-top" src="/images/thumbs/MRI_PE_UNet_prediction.png" alt="The same slice after U-Net artifact reduction">
      <span class="swap-hint" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4.04 4.69a.5.5 0 0 1 .65-.65l16 6.5a.5.5 0 0 1-.06.95l-6.13 1.58a2 2 0 0 0-1.43 1.43l-1.58 6.13a.5.5 0 0 1-.95.06z"/></svg><span><span class="hint-hover">Hover</span><span class="hint-tap">Tap</span><span class="hint-more"> for U-Net</span></span></span>
    </div>
    <div>
      <a class="pub-title" href="https://link.springer.com/article/10.1007/s10278-025-01639-8" target="_blank" rel="noopener">Ultra-Low-Dose CTPA Using Sparse Sampling CT Combined with the U-Net for Deep Learning-Based Artifact Reduction: An Exploratory Study</a>
      <p class="pub-authors">Andreas Philipp Sauter*, <span class="me">Johannes Thalhammer*</span>, Felix Meurer, Tina Dorosti, Daniel Sasse, Jessica Ritter, Yannik Leonhardt, Franz Pfeiffer, Florian Schaff, Daniela Pfeiffer <span class="note">(* equal contribution)</span></p>
      <p class="pub-venue"><em>Journal of Imaging Informatics in Medicine</em>, 2025</p>
      <p class="pub-links"><a href="https://link.springer.com/article/10.1007/s10278-025-01639-8" target="_blank" rel="noopener">paper</a></p>
      <p class="pub-tldr">A dual-frame U-Net removes sparse-sampling artifacts from CT pulmonary angiograms, improving image quality, reader confidence, and diagnostic performance, which supports substantial dose reduction.</p>
    </div>
  </div>

  <div class="pub">
    <div class="pub-thumb plot">
      <img src="/images/thumbs/hemorrhagethumbnail.png" alt="Plot of hemorrhage detection AUC-ROC versus number of views: U-Net stays near full-view performance while FBP and TV drop at sparse views">
    </div>
    <div>
      <a class="pub-title" href="https://pubs.rsna.org/doi/full/10.1148/ryai.230275" target="_blank" rel="noopener">Improving Automated Hemorrhage Detection at Sparse-View CT via U-Net–Based Artifact Reduction</a>
      <p class="pub-authors"><span class="me">Johannes Thalhammer</span>, Manuel Schultheiß, Tina Dorosti, Tobias Lasser, Franz Pfeiffer, Daniela Pfeiffer, Florian Schaff</p>
      <p class="pub-venue"><em>Radiology: Artificial Intelligence</em>, 2024</p>
      <p class="pub-links"><a href="https://pubs.rsna.org/doi/full/10.1148/ryai.230275" target="_blank" rel="noopener">paper</a><span class="sep">/</span><a href="https://github.com/J-3TO/Sparse-View-Cranial-CT-Reconstruction" target="_blank" rel="noopener">code</a></p>
      <p class="pub-tldr">U-Net post-processing of sparse-view cranial CT keeps automated hemorrhage detection close to full-view performance while using 16× fewer projection views.</p>
    </div>
  </div>

  <!-- ══════════ Footer ══════════ -->
  <footer class="site-footer">
    <a href="/privacy/">Privacy policy</a>
    <span>Design inspired by <a href="https://jonbarron.info/" target="_blank" rel="noopener">Jon Barron's website</a>.</span>
  </footer>

</div>
