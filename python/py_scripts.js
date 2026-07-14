const py_scripts = {
    blessing: {
        graph1:
            `
            # -------------------------------------
            # This Python code is run using Pyodide 
            # licensed under the MPL-2.0 license
            # -------------------------------------
            # Charts are generated using Chart.js
            # licensed under the MIT license
            # -------------------------------------

            # Import user's parameters (N, distribution choice)
            import js_vars_bless 
            import numpy as np 

            # Draw N points in d dimensions from the chosen distribution
            def sample_from_distrib(N, dist, d=1):
                if dist == "uniform":
                    return np.random.rand(N, d)
                elif dist == "normal":
                    return np.random.normal(size=(N, d))
                elif dist == "exponential":
                    return np.random.exponential(size=(N, d))

            def blessing():
                N = js_vars_bless.N
                dist = js_vars_bless.dist
                # Return a numpy distribution (uniform, normal, exponential) 
                # based on user's choice
                X = sample_from_distrib(N, dist)  
                # Compute means for every N value
                mean = np.cumsum(X) / np.arange(1, N + 1)
                # Compute moments
                mu = float(np.mean(X))
                sigma = float(np.std(X))
                ns = np.arange(1, N + 1)
                sigmaN = sigma / np.sqrt(ns)
                # Return arrays to plot with Chart.js
                return (mean, np.array([mu]), ns, sigmaN)

            # Run the function
            blessing
            `
    },
    curse: {
        setup:
            `
            # -------------------------------------
            # This Python code is run using Pyodide
            # licensed under the MPL-2.0 license
            # -------------------------------------

            # Import user's parameters (norm choice, distribution choice)
            import js_vars
            import numpy as np
            from scipy.spatial.distance import pdist

            norm = js_vars.norm
            dist = js_vars.dist

            # Draw N points in d dimensions from the chosen distribution
            def sample_from_distrib(N, dist, d=1):
                if dist == "uniform":
                    return np.random.rand(N, d)
                elif dist == "normal":
                    return np.random.normal(size=(N, d))
                elif dist == "exponential":
                    return np.random.exponential(size=(N, d))

            # Theoretical maximum distance between two points in the chosen norm.
            def max_dist(d):
                if norm == "l1":
                    return d
                elif norm == "l2":
                    return np.sqrt(d) / 2
                else:
                    return 1.0

            # Build the histogram bin edges used to display the
            # distance distributions. The upper bound max_x is set
            # so that the plot size fits the data
            def setup(norm="l2", dist="normal"):
                if norm == "l1":
                    if dist == "uniform":
                        max_x = 55
                    elif dist == "normal":
                        max_x = 200
                    else:
                        max_x = 200
                elif norm == "l2":
                    if dist == "uniform":
                        max_x = 6
                    elif dist == "normal":
                        max_x = 25
                    else:
                        max_x = 25
                else:
                    if dist == "uniform":
                        max_x = 1
                    elif dist == "normal":
                        max_x = 10
                    else:
                        max_x = 15

                # 200 evenly spaced bins: raw distances in [0, max_x]
                # and normalized distances in [0, 2]
                bins = 200
                maxList = np.linspace(0, max_x, bins)
                maxListNormalized = np.linspace(0, 2, bins)
                return (maxList, maxListNormalized)

            # Run the function
            setup()
            `,
        graph1:
            `
            # -------------------------------------
            # This Python code is run using Pyodide
            # licensed under the MPL-2.0 license
            # -------------------------------------
            # Charts are generated using Chart.js
            # licensed under the MIT license
            # -------------------------------------

            # Import user's parameters (norm choice, distribution choice)
            import js_vars
            norm = js_vars.norm
            dist = js_vars.dist


            def curse(norm, dist):
                print(f"norm :{norm}")
                # Map the chosen norm to the metric name expected by scipy's pdist
                m = "cityblock" if norm == "l1" else "euclidean" if norm == "l2" else "chebyshev"

                # N: number of points per experiment, dimension: list of D values to test
                N = int(js_vars.N2)
                dimension = [int(d) for d in list(js_vars.dimensions)]
                mus = []  # mean distance for each dimension
                cvs = []  # coefficient of variation (sigma/mu) for each dimension

                # Build the bin edges used for the histograms
                bins, normalizedBins = setup(norm, dist)

                res = []        # histograms of raw distances
                res_norm = []   # histograms of normalized distances

                for d in dimension:
                    # Allocate empty histogram counters
                    nbPoints = np.zeros_like(bins, dtype=np.int64)
                    nbPoints_norm = np.zeros_like(normalizedBins, dtype=np.int64)
                    # Sample N points in D dimensions and compute all pairwise distances
                    x = sample_from_distrib(N, dist, d)
                    distances = pdist(x, metric=m)
                    mu = np.mean(distances)
                    sigma = np.std(distances)

                    # Normalization: for the uniform case we use the theoretical max distance
                    # otherwise we fall back to the empirical mean
                    if dist == "uniform":
                        normalizer = max_dist(d)
                    else:
                        normalizer = mu

                    distances_norm = distances / normalizer
                    # Assign each distance to the corresponding histogram bin
                    idx = np.searchsorted(bins, distances, side="right")
                    idx_norm = np.searchsorted(normalizedBins, distances_norm, side="right")
                    # Discard distances that fall outside the predefined bin range
                    valid = idx < bins.size
                    valid_norm = idx_norm < normalizedBins.size
                    # Accumulate bin counts
                    nbPoints += np.bincount(idx[valid], minlength=bins.size)
                    nbPoints_norm += np.bincount(idx_norm[valid_norm], minlength=normalizedBins.size)
                    # Store summary statistics: mean distance and coefficient of variation.
                    mu = np.mean(distances)
                    sigma = np.std(distances)
                    mus.append(mu)
                    cvs.append(sigma / mu)
                    res.append(nbPoints.astype(int))
                    res_norm.append(nbPoints_norm.astype(int))

                # Return values to plot with Chart.js
                return (bins, res, cvs, res_norm)

            # Run the function
            curse(norm, dist)
            `,
        graph2:
            `
            # -------------------------------------
            # This Python code is run using Pyodide
            # licensed under the MPL-2.0 license
            # -------------------------------------
            # Charts are generated using Chart.js
            # licensed under the MIT license
            # -------------------------------------

            # Import user's parameters (D: dimension, N: nb of points,
            # norm: distance choice, dist: distribution choice)
            import js_vars
            D = js_vars.D
            N = js_vars.N
            norm = js_vars.norm
            dist = js_vars.dist


            def gen_ring(D, N, norm, dist):
                # Map the chosen norm to the order parameter used by np.linalg.norm
                o = 1 if norm == "l1" else 2 if norm == "l2" else float('inf')
                # Sample N points in D dimensions from the chosen distribution
                s = sample_from_distrib(N, dist, D)
                # Pick the first sampled point as the reference center
                c = s[0]

                # Compute the distance from the center to every other point.
                # Since we only want to visualize the concentration of distances
                # (curse of dimensionality), the angular position is not meaningful:
                # we draw a uniform random angle to scatter the points on a 2D plane.
                distances, angles = [], []
                for p in s[1:]:
                    distances.append(np.linalg.norm(c - p, ord=o))
                    angles.append(np.random.uniform(0, 2 * np.pi))

                # Convert (radius, angle) polar coordinates into 2D cartesian points
                points = np.array([[r * np.cos(a), r * np.sin(a)]
                                    for r, a in zip(distances, angles)])
                # Mean distance from the center (used to draw the red circle)
                mu = np.mean(distances)
                return points, mu

            # Run the function
            gen_ring(D, N, norm, dist)
            `
    },
};
