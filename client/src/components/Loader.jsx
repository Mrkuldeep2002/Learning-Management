import React from 'react';

const Loader = () => {
  return (
      <div className="relative">
        <div
          className="loader-text"
          
        >
        </div>
    

      {/* Tailwind + CSS for 3D Spinners */}
      <style jsx>{`
        @keyframes rotateBefore {
          from {
            transform: rotateX(60deg) rotateY(45deg) rotateZ(-306.849deg);
          }
          to {
            transform: rotateX(60deg) rotateY(45deg) rotateZ(53.151deg);
          }
        }

        @keyframes rotateAfter {
          from {
            transform: rotateX(240deg) rotateY(45deg) rotateZ(182.185deg);
          }
          to {
            transform: rotateX(240deg) rotateY(45deg) rotateZ(542.185deg);
          }
        }

       

        .loader-text {
          position: relative;
          display: inline-block;
          font-size: 10px;
          line-height: normal;
          letter-spacing: 1px;
        }

        .loader-text::before,
        .loader-text::after {
          content: '';
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          width: 10em;
          height: 10em;
          margin: auto;
          background-color: pink;
          transform-style: preserve-3d;
          transform-origin: center;
          perspective: 340px;
          perspective-origin: 50% 50%;
          mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 266 297'><path d='M171.507813,3.250000038 C226.208183,12.8577111 297.112722,71.4912823 250.895599,108.410155 C216.582024,135.82031 186.528405,97.0624964 156.800774,85.7734346 C127.073143,74.4843721 76.8884632,84.2161462 60.1289065,108.410155 C-15.9804685,218.281247 145.277344,296.667968 145.277344,296.667968 C145.277344,296.667968 -25.4492187,257.242198 3.3984375,108.410155 C16.3070661,41.8114174 84.7275829,-11.9922985 171.507813,3.250000038 Z'/></svg>");
          mask-repeat: no-repeat;
          mask-size: 10em 10em;
          -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 266 297'><path d='M171.507813,3.250000038 C226.208183,12.8577111 297.112722,71.4912823 250.895599,108.410155 C216.582024,135.82031 186.528405,97.0624964 156.800774,85.7734346 C127.073143,74.4843721 76.8884632,84.2161462 60.1289065,108.410155 C-15.9804685,218.281247 145.277344,296.667968 145.277344,296.667968 C145.277344,296.667968 -25.4492187,257.242198 3.3984375,108.410155 C16.3070661,41.8114174 84.7275829,-11.9922985 171.507813,3.250000038 Z'/></svg>");
          -webkit-mask-repeat: no-repeat;
          -webkit-mask-size: 10em 10em;
        }

        .loader-text::before {
          animation: rotateBefore 750ms infinite linear reverse;
        }

        .loader-text::after {
          animation: rotateAfter 750ms infinite linear;
        }
      `}</style>
    </div>
  );
};

export default Loader;