# Episode 2 · no setup needed: the panels use numpy only.

# %% extras
# "Rotate b around a, and watch the cosine travel from one, through zero, to minus one."
for deg in (0, 45, 90, 135, 180):
    t = np.radians(deg)
    b_rot = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]]) @ a * 0.6
    print(f"{deg:3d}°  cosine {a @ b_rot / (np.linalg.norm(a) * np.linalg.norm(b_rot)):+.3f}")
